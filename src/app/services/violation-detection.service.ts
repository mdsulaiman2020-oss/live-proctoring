import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import type {
  HardwareTier, TierSettings, ViolationEvent, ViolationKind, ProctorStatus,
} from '../models/violation.types';
import { DeviceProfileService } from './device-profile.service';

// ─── Model URLs (all served locally — required under COEP: require-corp) ──────

const FACE_LANDMARKER_URL = '/assets/models/face_landmarker.task';
const HAND_LANDMARKER_URL = '/assets/models/hand_landmarker.task';
const ONNX_FACE_MODEL     = '/assets/models/mobilefacenet.onnx';
const ONNX_OBJ_MODEL      = '/assets/models/yolov8n.onnx';

// ─── Worker frame cadences ────────────────────────────────────────────────────

// ONNX object detection — only high/mid (Infinity = disabled for that tier).
const ONNX_OBJ_INTERVALS: Record<HardwareTier, number> = {
  'high': 3_000, 'mid': 5_000, 'low': Infinity, 'ultra-low': Infinity,
};
const ONNX_IDENTITY_INTERVAL_MS = 30_000;

// Default tier (overwritten by the MediaPipe worker's TIER_UPDATE messages).
const DEFAULT_TIER: TierSettings =
  { tier: 'mid', frameGrabSize: 224, faceIntervalMs: 150, gazeIntervalMs: 2000 };

// ─── DOM-origin violations (tab switch / device loss) handled on main thread ──

const DOM_VIOLATION_COOLDOWN: Partial<Record<ViolationKind, number>> = {
  TAB_SWITCH: 1_000, SCREEN_SHARE_ENDED: 0, CAMERA_LOST: 0,
};
const DOM_VIOLATION_SEVERITY: Partial<Record<ViolationKind, 'warning' | 'critical'>> = {
  TAB_SWITCH: 'critical', SCREEN_SHARE_ENDED: 'critical', CAMERA_LOST: 'critical',
};

// ─── Service ──────────────────────────────────────────────────────────────────

export type IdentityStatus = 'disabled' | 'pending' | 'captured';

@Injectable({ providedIn: 'root' })
export class ViolationDetectionService implements OnDestroy {

  // ── Public observables ──────────────────────────────────────────────────
  readonly violations$     = new Subject<ViolationEvent>();
  readonly status$         = new BehaviorSubject<ProctorStatus>('idle');
  readonly tier$           = new BehaviorSubject<TierSettings>(DEFAULT_TIER);
  readonly stream$         = new BehaviorSubject<MediaStream | null>(null);
  readonly identityStatus$ = new BehaviorSubject<IdentityStatus>('disabled');

  // ── Workers ───────────────────────────────────────────────────────────────
  private mpWorker:   Worker | null = null;   // MediaPipe (classic) — vision detection
  private onnxWorker: Worker | null = null;   // ONNX — identity + object detection

  private mpReady   = false;
  private mpPending = false;
  private faceIntervalMs = DEFAULT_TIER.faceIntervalMs;
  private frameGrabSize  = DEFAULT_TIER.frameGrabSize;
  private lastFaceGrabMs = 0;

  private onnxReady        = false;
  private onnxFramePending = false;
  private identityReferenceSet = false;
  private lastOnnxObjMs = 0;
  private lastOnnxIdMs  = 0;

  // Latest face bounds (normalised) reported by the MediaPipe worker, used to
  // crop the face for the ONNX identity model.
  private faceBounds = { minX: 0.1, minY: 0.05, maxX: 0.9, maxY: 0.95 };
  private hasFaceBounds = false;

  // ── Media ────────────────────────────────────────────────────────────────
  private webcamStream: MediaStream | null = null;
  private screenStream: MediaStream | null = null;
  private videoEl: HTMLVideoElement | null = null;

  // ── Frame loop ─────────────────────────────────────────────────────────────
  // Driven by requestVideoFrameCallback (fires only on new camera frames, pauses
  // when hidden) where available, falling back to requestAnimationFrame.
  private rafId: number | null = null;
  private vfcId: number | null = null;
  private useVfc = false;
  private currentTier: HardwareTier = 'mid';

  // ── DOM violation cooldowns ──────────────────────────────────────────────
  private readonly lastDomViolationAt = new Map<ViolationKind, number>();

  // ── Event listeners ──────────────────────────────────────────────────────
  private onVisibilityChange?: () => void;
  private onWindowBlur?: () => void;
  private onWebcamEnded?: () => void;
  private onScreenEnded?: () => void;

  constructor(
    private ngZone: NgZone,
    private profile: DeviceProfileService,
  ) {}

  // ─── Public API ───────────────────────────────────────────────────────────

  async start(): Promise<void> {
    if (this.status$.value !== 'idle') return;
    this.status$.next('starting');
    this.profile.logProfile();

    try {
      // 1. Webcam (no audio track)
      this.webcamStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 360 }, frameRate: { ideal: 15, max: 30 } },
        audio: false,
      });
      this.stream$.next(this.webcamStream);
      this.onWebcamEnded = () => this.emitDomViolation('CAMERA_LOST', 'Camera stream was interrupted');
      this.webcamStream.getVideoTracks()[0]?.addEventListener('ended', this.onWebcamEnded);

      // 2. Screen share (optional)
      try {
        this.screenStream = await navigator.mediaDevices.getDisplayMedia({
          video: { frameRate: { ideal: 10, max: 15 } }, audio: false,
        });
        this.onScreenEnded = () => this.emitDomViolation('SCREEN_SHARE_ENDED', 'Screen sharing was stopped');
        this.screenStream.getVideoTracks()[0]?.addEventListener('ended', this.onScreenEnded);
      } catch {
        console.warn('[Proctor] Screen share not granted — continuing without it');
      }

      // 3. Hidden video element
      this.videoEl = document.createElement('video');
      this.videoEl.srcObject = this.webcamStream;
      this.videoEl.muted = true;
      this.videoEl.playsInline = true;
      await this.videoEl.play();

      // 4. Tab-switch / blur
      this.setupFocusDetection();

      // 5. Hardware tier
      this.currentTier = this.profile.detectTier();

      // 6. Spawn workers (both load models in their own threads — UI never blocks)
      this.ngZone.runOutsideAngular(() => {
        this.initMpWorker();
        this.initOnnxWorker();
      });

      // 7. Start frame-grab loop
      this.ngZone.runOutsideAngular(() => this.startFrameLoop());
      this.status$.next('running');

      console.info('[Proctor] Started — tier:', this.currentTier,
        '| SharedArrayBuffer:', typeof SharedArrayBuffer !== 'undefined');
    } catch (err) {
      this.status$.next('error');
      this.cleanup();
      console.error('[Proctor] Start failed:', err);
      throw err;
    }
  }

  stop(): void {
    if (this.status$.value === 'idle') return;
    this.status$.next('stopping');
    this.cleanup();
    this.status$.next('idle');
    console.info('[Proctor] Stopped');
  }

  ngOnDestroy(): void { this.stop(); }

  // ─── MediaPipe worker (classic — all vision inference off main thread) ─────

  private initMpWorker(): void {
    // Classic worker (NOT { type: 'module' }) so MediaPipe's importScripts works.
    const w = new Worker('/workers/mediapipe.worker.js');
    this.mpWorker = w;
    w.onmessage = (ev) => this.onMpMessage(ev);
    w.onerror   = (e)  => console.error('[Proctor] MediaPipe worker error:', e);

    w.postMessage({
      type: 'INIT',
      tier: this.currentTier,
      wasmBase: `${location.origin}/assets/mediapipe/wasm`,
      faceModelUrl: FACE_LANDMARKER_URL,
      handModelUrl: HAND_LANDMARKER_URL,
    });
  }

  private onMpMessage(ev: MessageEvent): void {
    const msg = ev.data;
    switch (msg.type) {
      case 'READY':
        this.mpReady = true;
        console.info('[Proctor] MediaPipe worker ready — tier:', msg.tier?.tier);
        break;
      case 'HAND_READY':
        console.info('[Proctor] HandLandmarker ready (worker)');
        break;
      case 'TIER_UPDATE':
        this.currentTier    = msg.settings.tier;
        this.faceIntervalMs = msg.settings.faceIntervalMs;
        this.frameGrabSize  = msg.settings.frameGrabSize;
        this.ngZone.run(() => this.tier$.next(msg.settings));
        break;
      case 'GEOMETRY':
        this.faceBounds = msg.bounds;
        this.hasFaceBounds = true;
        break;
      case 'VIOLATION':
        this.dispatchViolation(msg.event);
        break;
      case 'FRAME_DONE':
        this.mpPending = false;
        break;
      case 'LOG':
        console.info('[Proctor][MP]', msg.message);
        break;
      case 'ERROR':
        console.error('[Proctor][MP]', msg.message);
        break;
    }
  }

  // ─── ONNX worker (identity + object detection) ─────────────────────────────

  private initOnnxWorker(): void {
    const hasSAB = typeof SharedArrayBuffer !== 'undefined';
    const numThreads = hasSAB
      ? Math.max(1, Math.min(2, (navigator.hardwareConcurrency || 2) - 2))
      : 1;

    const w = new Worker(new URL('../workers/onnx.worker', import.meta.url), { type: 'module' });
    this.onnxWorker = w;
    w.onmessage = (ev) => this.onOnnxMessage(ev);
    w.onerror   = (e)  => console.error('[Proctor] ONNX worker error:', e);

    // Object detection is disabled on low/ultra-low — don't even load YOLO there.
    const loadObjects = ONNX_OBJ_INTERVALS[this.currentTier] !== Infinity;

    w.postMessage({
      type: 'INIT',
      wasmBase: '/assets/onnx/',
      faceModelPath: ONNX_FACE_MODEL,
      objModelPath:  ONNX_OBJ_MODEL,
      numThreads,
      loadObjects,
    });
    console.info('[Proctor] ONNX worker spawned — threads:', numThreads, '| SAB:', hasSAB, '| loadObjects:', loadObjects);
  }

  private onOnnxMessage(ev: MessageEvent): void {
    const msg = ev.data;
    switch (msg.type) {
      case 'READY':
        this.onnxReady = true;
        console.info('[Proctor] ONNX ready — identity:', msg.hasIdentity, '| objects:', msg.hasObjects);
        if (msg.hasIdentity) {
          this.ngZone.run(() => this.identityStatus$.next('pending'));
          void this.captureIdentityReference();
        }
        break;
      case 'REFERENCE_SET':
        this.identityReferenceSet = true;
        this.onnxFramePending = false;
        this.ngZone.run(() => this.identityStatus$.next('captured'));
        console.info('[Proctor] Identity reference captured');
        break;
      case 'IDENTITY_RESULT':
        this.onnxFramePending = false;
        if (!msg.match) {
          this.dispatchViolation({
            kind: 'IDENTITY_MISMATCH', severity: 'critical', timestamp: Date.now(),
            detail: `Face doesn't match registered candidate (similarity ${(msg.similarity * 100).toFixed(0)}%)`,
          });
        }
        break;
      case 'OBJECT_RESULT':
        this.onnxFramePending = false;
        if (msg.labels?.length) {
          this.dispatchViolation({
            kind: 'SUSPICIOUS_OBJECT', severity: 'critical', timestamp: Date.now(),
            detail: `Detected: ${(msg.labels as string[]).join(', ')}`,
          });
        }
        break;
      case 'FRAME_DONE':
        this.onnxFramePending = false;
        break;
    }
  }

  private async captureIdentityReference(attempts = 0): Promise<void> {
    if (attempts > 40 || !this.videoEl || !this.onnxWorker) return;
    if (!this.hasFaceBounds || this.videoEl.readyState < 2) {
      setTimeout(() => void this.captureIdentityReference(attempts + 1), 500);
      return;
    }
    try {
      const crop = await this.extractFaceCrop();
      if (!crop) { setTimeout(() => void this.captureIdentityReference(attempts + 1), 500); return; }
      this.onnxFramePending = true;
      this.onnxWorker.postMessage({ type: 'SET_REFERENCE', faceCrop: crop }, [crop]);
    } catch {
      setTimeout(() => void this.captureIdentityReference(attempts + 1), 500);
    }
  }

  private async extractFaceCrop(): Promise<ImageBitmap | null> {
    if (!this.videoEl) return null;
    const vw = this.videoEl.videoWidth, vh = this.videoEl.videoHeight;
    if (!vw || !vh) return null;
    const b = this.faceBounds;
    const sx = b.minX * vw, sy = b.minY * vh;
    const sw = (b.maxX - b.minX) * vw, sh = (b.maxY - b.minY) * vh;
    if (sw < 20 || sh < 20) return null;
    return createImageBitmap(this.videoEl, sx, sy, sw, sh);
  }

  // ─── Frame-grab loop (main thread does NO inference — only cheap GPU grabs) ─

  private startFrameLoop(): void {
    const video = this.videoEl!;
    const tick = (): void => {
      if (!this.videoEl || (this.videoEl.readyState ?? 0) < 2) return;

      const now = performance.now();

      // Feed the MediaPipe worker at the tier's face cadence
      if (this.mpReady && !this.mpPending && now - this.lastFaceGrabMs >= this.faceIntervalMs) {
        this.lastFaceGrabMs = now;
        void this.grabAndSendMpFrame(now);
      }

      // Feed the ONNX worker (objects, then identity) — runs far less often
      if (this.onnxReady && !this.onnxFramePending) {
        const objInterval = ONNX_OBJ_INTERVALS[this.currentTier];
        if (objInterval !== Infinity && now - this.lastOnnxObjMs >= objInterval) {
          void this.sendOnnxFrame('DETECT_OBJECTS', now);
        } else if (this.identityReferenceSet && now - this.lastOnnxIdMs >= ONNX_IDENTITY_INTERVAL_MS) {
          void this.sendOnnxFrame('CHECK_IDENTITY', now);
        }
      }
    };

    // requestVideoFrameCallback fires per *camera* frame (~15-30Hz) instead of per
    // display refresh (~60-120Hz), and pauses when the tab is hidden — far fewer
    // idle main-thread wakeups. Fall back to RAF where unsupported.
    this.useVfc = typeof (video as unknown as { requestVideoFrameCallback?: unknown }).requestVideoFrameCallback === 'function';
    if (this.useVfc) {
      const vfcLoop = (): void => {
        tick();
        this.vfcId = (this.videoEl as unknown as { requestVideoFrameCallback(cb: () => void): number })
          .requestVideoFrameCallback(vfcLoop);
      };
      this.vfcId = (video as unknown as { requestVideoFrameCallback(cb: () => void): number })
        .requestVideoFrameCallback(vfcLoop);
    } else {
      const rafLoop = (): void => { this.rafId = requestAnimationFrame(rafLoop); tick(); };
      this.rafId = requestAnimationFrame(rafLoop);
    }
  }

  private async grabAndSendMpFrame(ts: number): Promise<void> {
    if (!this.videoEl || !this.mpWorker) return;
    try {
      this.mpPending = true;
      // Downscale at grab to the tier's frameGrabSize — cuts transfer cost AND
      // MediaPipe inference cost (smaller input tensor). Face/iris/mouth detection
      // don't need full camera resolution.
      const vw = this.videoEl.videoWidth || 640;
      const vh = this.videoEl.videoHeight || 360;
      const rw = this.frameGrabSize;
      const rh = Math.max(1, Math.round(rw * vh / vw));
      const bitmap = await createImageBitmap(this.videoEl, {
        resizeWidth: rw, resizeHeight: rh, resizeQuality: 'low',
      });
      this.mpWorker.postMessage({ type: 'FRAME', bitmap, ts }, [bitmap]);
    } catch {
      this.mpPending = false;
    }
  }

  private async sendOnnxFrame(type: 'DETECT_OBJECTS' | 'CHECK_IDENTITY', ts: number): Promise<void> {
    if (!this.videoEl || !this.onnxWorker) return;
    try {
      this.onnxFramePending = true;
      if (type === 'DETECT_OBJECTS') {
        this.lastOnnxObjMs = ts;
        const bitmap = await createImageBitmap(this.videoEl);
        this.onnxWorker.postMessage({ type: 'DETECT_OBJECTS', frame: bitmap, ts }, [bitmap]);
      } else {
        this.lastOnnxIdMs = ts;
        const crop = await this.extractFaceCrop();
        if (!crop) { this.onnxFramePending = false; return; }
        this.onnxWorker.postMessage({ type: 'CHECK_IDENTITY', faceCrop: crop, ts }, [crop]);
      }
    } catch {
      this.onnxFramePending = false;
    }
  }

  // ─── Violation dispatch ───────────────────────────────────────────────────

  // Vision/ONNX violations already passed worker-side cooldowns — just surface them.
  private dispatchViolation(event: ViolationEvent): void {
    const icon = event.severity === 'critical' ? '🔴' : '🟡';
    console.warn(`${icon} [Proctor] ${event.kind} | ${event.severity.toUpperCase()} |`, event.detail ?? '');
    this.ngZone.run(() => this.violations$.next(event));
  }

  // DOM-origin violations (tab switch, device loss) — own cooldown on main thread.
  private emitDomViolation(kind: ViolationKind, detail?: string): void {
    const now = Date.now();
    if (now - (this.lastDomViolationAt.get(kind) ?? 0) < (DOM_VIOLATION_COOLDOWN[kind] ?? 0)) return;
    this.lastDomViolationAt.set(kind, now);
    this.dispatchViolation({ kind, severity: DOM_VIOLATION_SEVERITY[kind] ?? 'critical', timestamp: now, detail });
  }

  // ─── Focus / tab-switch ───────────────────────────────────────────────────

  private setupFocusDetection(): void {
    this.onVisibilityChange = () => {
      if (document.hidden) this.emitDomViolation('TAB_SWITCH', 'Candidate switched tab or minimised window');
    };
    this.onWindowBlur = () => this.emitDomViolation('TAB_SWITCH', 'Exam window lost focus');
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    window.addEventListener('blur', this.onWindowBlur);
  }

  private teardownFocusDetection(): void {
    if (this.onVisibilityChange) document.removeEventListener('visibilitychange', this.onVisibilityChange);
    if (this.onWindowBlur)       window.removeEventListener('blur', this.onWindowBlur);
  }

  // ─── Cleanup ──────────────────────────────────────────────────────────────

  private cleanup(): void {
    if (this.rafId !== null) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    if (this.vfcId !== null && this.videoEl) {
      (this.videoEl as unknown as { cancelVideoFrameCallback?: (id: number) => void })
        .cancelVideoFrameCallback?.(this.vfcId);
    }
    this.vfcId = null;

    if (this.mpWorker)   { this.mpWorker.postMessage({ type: 'DESTROY' });   this.mpWorker = null; }
    if (this.onnxWorker) { this.onnxWorker.postMessage({ type: 'DESTROY' }); this.onnxWorker = null; }
    this.mpReady = false; this.mpPending = false;
    this.onnxReady = false; this.onnxFramePending = false;
    this.identityReferenceSet = false; this.hasFaceBounds = false;
    this.ngZone.run(() => this.identityStatus$.next('disabled'));

    this.teardownFocusDetection();

    if (this.onWebcamEnded) this.webcamStream?.getVideoTracks()[0]?.removeEventListener('ended', this.onWebcamEnded);
    if (this.onScreenEnded) this.screenStream?.getVideoTracks()[0]?.removeEventListener('ended', this.onScreenEnded);
    this.webcamStream?.getTracks().forEach(t => t.stop());
    this.screenStream?.getTracks().forEach(t => t.stop());
    this.webcamStream = null; this.screenStream = null; this.videoEl = null;
    this.stream$.next(null);

    this.lastFaceGrabMs = 0; this.lastOnnxObjMs = 0; this.lastOnnxIdMs = 0;
    this.lastDomViolationAt.clear();
  }
}
