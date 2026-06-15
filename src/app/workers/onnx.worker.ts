/**
 * ONNX inference worker — runs independently of the MediaPipe main-thread loop.
 *
 * Models (place in src/assets/models/):
 *   mobilefacenet.onnx  — input [1,3,112,112] float32 normalized to [-1,1]
 *                         output [1,128] or [1,512] L2-normalized embedding
 *   yolov8n.onnx        — input [1,3,640,640] float32 normalized to [0,1]
 *                         output [1,84,8400] (80 COCO classes)
 *
 * Download:
 *   YOLOv8n  → `yolo export model=yolov8n.pt format=onnx imgsz=640` (Ultralytics)
 *              or: https://github.com/ultralytics/assets/releases (yolov8n.onnx)
 *   MobileFaceNet → any ONNX export; common repos: deepinsight/insightface,
 *                   sirius-ai/MobileFaceNet, or export from PyTorch/TF checkpoint.
 */

// '/webgpu' entry bundles the JSEP build → WebGPU execution provider with WASM fallback.
import * as ort from 'onnxruntime-web/webgpu';

// ─── Worker message contracts ─────────────────────────────────────────────────

type InboundMsg =
  | { type: 'INIT'; wasmBase: string; faceModelPath: string; objModelPath: string; numThreads: number; loadObjects: boolean }
  | { type: 'SET_REFERENCE'; faceCrop: ImageBitmap }
  | { type: 'CHECK_IDENTITY'; faceCrop: ImageBitmap; ts: number }
  | { type: 'DETECT_OBJECTS'; frame: ImageBitmap; ts: number }
  | { type: 'DESTROY' };

type OutboundMsg =
  | { type: 'READY'; hasIdentity: boolean; hasObjects: boolean }
  | { type: 'REFERENCE_SET' }
  | { type: 'FRAME_DONE' }
  | { type: 'IDENTITY_RESULT'; match: boolean; similarity: number; ts: number }
  | { type: 'OBJECT_RESULT'; labels: string[]; ts: number }
  | { type: 'ERROR'; message: string };

// ─── COCO classes targeted for proctoring ────────────────────────────────────

const COCO_SUSPICIOUS: Record<number, string> = {
  63: 'laptop',
  64: 'mouse',
  65: 'remote',
  66: 'keyboard',
  67: 'cell phone',
  73: 'book',
  62: 'monitor / TV',
};

const OBJ_CONF_THRESHOLD = 0.50;
const OBJ_IOU_THRESHOLD  = 0.45;
const YOLO_INPUT_SIZE    = 320; // model exported at imgsz=320 → ~4× less compute than 640

// ─── Identity constants ───────────────────────────────────────────────────────

const FACE_INPUT_SIZE       = 112;
const IDENTITY_THRESHOLD    = 0.50; // cosine similarity; tune per model variant

// ─── Session state ────────────────────────────────────────────────────────────

let faceSession: ort.InferenceSession | null = null;
let objSession:  ort.InferenceSession | null = null;
let referenceEmbedding: Float32Array | null = null;

// ─── Utility ─────────────────────────────────────────────────────────────────

function post(msg: OutboundMsg): void {
  (self as DedicatedWorkerGlobalScope).postMessage(msg);
}

// ─── Model loading ────────────────────────────────────────────────────────────

async function initModels(
  wasmBase: string,
  faceModelPath: string,
  objModelPath: string,
  numThreads: number,
  loadObjects: boolean,
): Promise<void> {
  // String prefix — ort auto-resolves ort-wasm-simd-threaded.{jsep.,}{wasm,mjs} from this base
  ort.env.wasm.wasmPaths = wasmBase;
  ort.env.wasm.numThreads = numThreads;

  // Prefer WebGPU (offloads tensor math to GPU). Gated on navigator.gpu so
  // low-end devices skip straight to WASM.
  const hasWebGPU = !!(navigator as unknown as { gpu?: unknown }).gpu;
  console.info('[OnnxWorker] WebGPU available:', hasWebGPU, '| threads:', numThreads, '| loadObjects:', loadObjects);

  faceSession = await createSession('MobileFaceNet', faceModelPath, hasWebGPU);

  // Skip YOLO entirely when object detection is disabled for this tier
  // (low/ultra-low) — avoids a needless 12 MB download + parse + memory on weak devices.
  if (loadObjects) {
    objSession = await createSession('YOLOv8n', objModelPath, hasWebGPU);
  } else {
    console.info('[OnnxWorker] YOLOv8n skipped (object detection disabled for this tier)');
  }

  post({ type: 'READY', hasIdentity: !!faceSession, hasObjects: !!objSession });
}

/**
 * Creates a session preferring WebGPU, falling back to WASM if WebGPU session
 * creation throws. Some models (e.g. MobileFaceNet's PReLU ops) fail to build a
 * WebGPU graph and must run on WASM — this retries per-model rather than
 * disabling the model entirely.
 */
async function createSession(
  name: string, modelPath: string, hasWebGPU: boolean,
): Promise<ort.InferenceSession | null> {
  const base: ort.InferenceSession.SessionOptions = {
    graphOptimizationLevel: 'all',
    enableCpuMemArena: true,
  };

  if (hasWebGPU) {
    try {
      const s = await ort.InferenceSession.create(modelPath, { ...base, executionProviders: ['webgpu'] });
      console.info(`[OnnxWorker] ${name} ready (WebGPU)`);
      return s;
    } catch (e) {
      console.warn(`[OnnxWorker] ${name} WebGPU failed, retrying on WASM:`, e);
    }
  }

  try {
    const s = await ort.InferenceSession.create(modelPath, { ...base, executionProviders: ['wasm'] });
    console.info(`[OnnxWorker] ${name} ready (WASM)`);
    return s;
  } catch (e) {
    console.warn(`[OnnxWorker] ${name} unavailable:`, e);
    return null;
  }
}

// ─── Face preprocessing → CHW [-1, 1] ────────────────────────────────────────

function preprocessFace(bitmap: ImageBitmap): Float32Array {
  const s = FACE_INPUT_SIZE;
  const canvas = new OffscreenCanvas(s, s);
  const ctx = canvas.getContext('2d') as OffscreenCanvasRenderingContext2D;
  ctx.drawImage(bitmap, 0, 0, s, s);
  const px = ctx.getImageData(0, 0, s, s).data;

  const tensor = new Float32Array(3 * s * s);
  for (let i = 0; i < s * s; i++) {
    tensor[i]           = px[i * 4]     / 127.5 - 1.0; // R
    tensor[s*s + i]     = px[i * 4 + 1] / 127.5 - 1.0; // G
    tensor[2*s*s + i]   = px[i * 4 + 2] / 127.5 - 1.0; // B
  }
  return tensor;
}

// ─── Object detection preprocessing → CHW [0, 1] with letterbox ─────────────

function preprocessYolo(bitmap: ImageBitmap): { tensor: Float32Array; scaleX: number; scaleY: number; padX: number; padY: number } {
  const s = YOLO_INPUT_SIZE;
  const scale = Math.min(s / bitmap.width, s / bitmap.height);
  const w = Math.round(bitmap.width  * scale);
  const h = Math.round(bitmap.height * scale);
  const padX = Math.floor((s - w) / 2);
  const padY = Math.floor((s - h) / 2);

  const canvas = new OffscreenCanvas(s, s);
  const ctx = canvas.getContext('2d') as OffscreenCanvasRenderingContext2D;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, s, s);
  ctx.drawImage(bitmap, padX, padY, w, h);

  const px = ctx.getImageData(0, 0, s, s).data;
  const tensor = new Float32Array(3 * s * s);
  for (let i = 0; i < s * s; i++) {
    tensor[i]         = px[i * 4]     / 255.0; // R
    tensor[s*s + i]   = px[i * 4 + 1] / 255.0; // G
    tensor[2*s*s + i] = px[i * 4 + 2] / 255.0; // B
  }
  return { tensor, scaleX: scale, scaleY: scale, padX, padY };
}

// ─── Cosine similarity (L2-normalised) ───────────────────────────────────────

function cosineSim(a: Float32Array, b: Float32Array): number {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na  += a[i] * a[i];
    nb  += b[i] * b[i];
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb) || 1e-8);
}

function l2Normalize(v: Float32Array): Float32Array {
  let norm = 0;
  for (const x of v) norm += x * x;
  norm = Math.sqrt(norm) || 1e-8;
  const out = new Float32Array(v.length);
  for (let i = 0; i < v.length; i++) out[i] = v[i] / norm;
  return out;
}

// ─── YOLOv8 post-processing ───────────────────────────────────────────────────

interface Det { cx: number; cy: number; w: number; h: number; classId: number; score: number }

function iou(a: Det, b: Det): number {
  const ax1 = a.cx - a.w / 2, ay1 = a.cy - a.h / 2, ax2 = a.cx + a.w / 2, ay2 = a.cy + a.h / 2;
  const bx1 = b.cx - b.w / 2, by1 = b.cy - b.h / 2, bx2 = b.cx + b.w / 2, by2 = b.cy + b.h / 2;
  const ix = Math.max(0, Math.min(ax2, bx2) - Math.max(ax1, bx1));
  const iy = Math.max(0, Math.min(ay2, by2) - Math.max(ay1, by1));
  const inter = ix * iy;
  if (inter === 0) return 0;
  return inter / ((ax2-ax1)*(ay2-ay1) + (bx2-bx1)*(by2-by1) - inter);
}

function nms(dets: Det[], iouThr: number): Det[] {
  dets.sort((a, b) => b.score - a.score);
  const suppressed = new Uint8Array(dets.length);
  const keep: Det[] = [];
  for (let i = 0; i < dets.length; i++) {
    if (suppressed[i]) continue;
    keep.push(dets[i]);
    for (let j = i + 1; j < dets.length; j++) {
      if (!suppressed[j] && dets[i].classId === dets[j].classId && iou(dets[i], dets[j]) > iouThr) {
        suppressed[j] = 1;
      }
    }
  }
  return keep;
}

function postprocessYolo(data: Float32Array, numAnchors: number): string[] {
  // Output shape [1, 84, N] — N (anchor count) depends on input size:
  //   640px → 8400, 320px → 2100. Read it from the tensor dims, never hardcode.
  const N = numAnchors;
  const dets: Det[] = [];

  for (let i = 0; i < N; i++) {
    // Find max class score across suspicious classes only (skip others for speed)
    let maxScore = OBJ_CONF_THRESHOLD - 1e-6;
    let classId  = -1;
    for (const [cid] of Object.entries(COCO_SUSPICIOUS)) {
      const c = Number(cid);
      const score = data[(4 + c) * N + i];
      if (score > maxScore) { maxScore = score; classId = c; }
    }
    if (classId < 0) continue;

    dets.push({
      cx: data[0 * N + i],
      cy: data[1 * N + i],
      w:  data[2 * N + i],
      h:  data[3 * N + i],
      classId,
      score: maxScore,
    });
  }

  return nms(dets, OBJ_IOU_THRESHOLD).map(d => COCO_SUSPICIOUS[d.classId]);
}

// ─── Inference handlers ───────────────────────────────────────────────────────

async function setReference(bitmap: ImageBitmap): Promise<void> {
  if (!faceSession) { bitmap.close(); post({ type: 'FRAME_DONE' }); return; }

  try {
    const raw = preprocessFace(bitmap);
    bitmap.close(); // free GPU memory only after pixel data is extracted
    const inputName = faceSession.inputNames[0];
    const feed: Record<string, ort.Tensor> = {
      [inputName]: new ort.Tensor('float32', raw, [1, 3, FACE_INPUT_SIZE, FACE_INPUT_SIZE]),
    };
    const out = await faceSession.run(feed);
    const emb = out[faceSession.outputNames[0]].data as Float32Array;
    referenceEmbedding = l2Normalize(emb);
    post({ type: 'REFERENCE_SET' });
  } catch (e) {
    bitmap.close();
    console.warn('[OnnxWorker] SET_REFERENCE failed:', e);
    post({ type: 'FRAME_DONE' });
  }
}

async function checkIdentity(bitmap: ImageBitmap, ts: number): Promise<void> {
  if (!faceSession || !referenceEmbedding) { bitmap.close(); post({ type: 'FRAME_DONE' }); return; }

  try {
    const raw = preprocessFace(bitmap);
    bitmap.close();
    const inputName = faceSession.inputNames[0];
    const feed: Record<string, ort.Tensor> = {
      [inputName]: new ort.Tensor('float32', raw, [1, 3, FACE_INPUT_SIZE, FACE_INPUT_SIZE]),
    };
    const out = await faceSession.run(feed);
    const emb = l2Normalize(out[faceSession.outputNames[0]].data as Float32Array);
    const similarity = cosineSim(referenceEmbedding, emb);
    post({ type: 'IDENTITY_RESULT', match: similarity >= IDENTITY_THRESHOLD, similarity, ts });
  } catch (e) {
    bitmap.close();
    console.warn('[OnnxWorker] CHECK_IDENTITY failed:', e);
    post({ type: 'FRAME_DONE' });
  }
}

async function detectObjects(bitmap: ImageBitmap, ts: number): Promise<void> {
  if (!objSession) { bitmap.close(); post({ type: 'FRAME_DONE' }); return; }

  try {
    const { tensor } = preprocessYolo(bitmap);
    bitmap.close();
    const inputName = objSession.inputNames[0];
    const feed: Record<string, ort.Tensor> = {
      [inputName]: new ort.Tensor('float32', tensor, [1, 3, YOLO_INPUT_SIZE, YOLO_INPUT_SIZE]),
    };
    const out = await objSession.run(feed);
    const outTensor = out[objSession.outputNames[0]];
    const data = outTensor.data as Float32Array;
    // dims = [1, 84, N]; anchor count is the last dimension
    const numAnchors = outTensor.dims[outTensor.dims.length - 1];
    const labels = postprocessYolo(data, numAnchors);
    post({ type: 'OBJECT_RESULT', labels, ts });
  } catch (e) {
    bitmap.close();
    console.warn('[OnnxWorker] DETECT_OBJECTS failed:', e);
    post({ type: 'FRAME_DONE' });
  }
}

// ─── Message router ───────────────────────────────────────────────────────────

(self as DedicatedWorkerGlobalScope).onmessage = (ev: MessageEvent<InboundMsg>) => {
  const msg = ev.data;
  switch (msg.type) {
    case 'INIT':
      void initModels(msg.wasmBase, msg.faceModelPath, msg.objModelPath, msg.numThreads, msg.loadObjects);
      break;
    case 'SET_REFERENCE':
      void setReference(msg.faceCrop);
      break;
    case 'CHECK_IDENTITY':
      void checkIdentity(msg.faceCrop, msg.ts);
      break;
    case 'DETECT_OBJECTS':
      void detectObjects(msg.frame, msg.ts);
      break;
    case 'DESTROY':
      faceSession?.release?.();
      objSession?.release?.();
      (self as DedicatedWorkerGlobalScope).close();
      break;
  }
};
