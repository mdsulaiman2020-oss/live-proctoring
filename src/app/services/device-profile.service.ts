import { Injectable } from '@angular/core';
import type { HardwareTier, TierSettings } from '../models/violation.types';

const TIER_SETTINGS: Record<HardwareTier, TierSettings> = {
  'high':      { tier: 'high',      frameGrabSize: 256, faceIntervalMs: 80,  gazeIntervalMs: 1500 },
  'mid':       { tier: 'mid',       frameGrabSize: 224, faceIntervalMs: 150, gazeIntervalMs: 2000 },
  'low':       { tier: 'low',       frameGrabSize: 192, faceIntervalMs: 300, gazeIntervalMs: 2500 },
  'ultra-low': { tier: 'ultra-low', frameGrabSize: 160, faceIntervalMs: 600, gazeIntervalMs: 3500 },
};

@Injectable({ providedIn: 'root' })
export class DeviceProfileService {

  detectTier(): HardwareTier {
    const cores  = navigator.hardwareConcurrency ?? 2;
    const memory = (navigator as { deviceMemory?: number }).deviceMemory ?? 2;
    const gpu    = this.detectGpuClass();

    if (cores >= 8 && memory >= 8 && gpu === 'discrete') return 'high';
    if (cores >= 4 && memory >= 4)                       return 'mid';
    if (cores >= 2 && memory >= 2)                       return 'low';
    return 'ultra-low';
  }

  settingsFor(tier: HardwareTier): TierSettings {
    return { ...TIER_SETTINGS[tier] };
  }

  detectGpuClass(): 'discrete' | 'integrated' | 'unknown' {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') as WebGLRenderingContext | null;
      if (!gl) return 'unknown';
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      if (!ext) return 'unknown';
      const r = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) ?? '').toLowerCase();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      if (/nvidia|geforce|quadro|rtx|gtx|radeon rx|radeon pro/.test(r)) return 'discrete';
      if (/intel|iris|uhd|hd graphics|vega|radeon\(tm\) graphics/.test(r)) return 'integrated';
      return 'unknown';
    } catch {
      return 'unknown';
    }
  }

  logProfile(): void {
    const tier = this.detectTier();
    console.info('[DeviceProfile]', {
      tier,
      cores:  navigator.hardwareConcurrency,
      memory: (navigator as { deviceMemory?: number }).deviceMemory,
      gpu:    this.detectGpuClass(),
    });
  }
}
