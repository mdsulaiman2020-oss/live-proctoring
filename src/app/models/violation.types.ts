export type ViolationSeverity = 'warning' | 'critical';

export type ViolationKind =
  | 'NO_FACE'            // test taker missing
  | 'MULTIPLE_FACES'     // another person in frame
  | 'GAZE_AWAY'          // off-screen gaze (iris tracking)
  | 'SPEAKING'           // mouth movement sustained (candidate talking)
  | 'HAND_GESTURE'       // unnatural hand position (raised/near face)
  | 'SUSPICIOUS_OBJECT'  // phone / book / device detected (YOLOv8-nano)
  | 'IDENTITY_MISMATCH'  // face embedding doesn't match registered candidate (MobileFaceNet)
  | 'TAB_SWITCH'
  | 'FACE_COVERED'
  | 'SCREEN_SHARE_ENDED'
  | 'CAMERA_LOST';

export interface ViolationEvent {
  kind: ViolationKind;
  severity: ViolationSeverity;
  timestamp: number;
  detail?: string;
}

export type HardwareTier = 'high' | 'mid' | 'low' | 'ultra-low';

export interface TierSettings {
  tier: HardwareTier;
  frameGrabSize: number;
  faceIntervalMs: number;
  gazeIntervalMs: number;
}

export type ProctorStatus = 'idle' | 'starting' | 'running' | 'stopping' | 'error';

// Worker message types kept for potential future use
export type WorkerInbound =
  | { type: 'INIT'; mediapipeWasmBase: string; modelUrl: string; tier: TierSettings }
  | { type: 'FRAME'; bitmap: ImageBitmap; ts: number }
  | { type: 'DESTROY' };

export type WorkerOutbound =
  | { type: 'READY' }
  | { type: 'FRAME_DONE'; ts: number }
  | { type: 'VIOLATION'; event: ViolationEvent }
  | { type: 'TIER_UPDATE'; settings: TierSettings }
  | { type: 'ERROR'; message: string };
