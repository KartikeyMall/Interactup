// Synthesized Web Audio API sound effects engine (zero external audio dependencies)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private lastEffectAt = 0;
  private unlocked = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const unlock = () => {
        this.ensureContext();
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        this.unlocked = true;
      };
      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended' && this.unlocked) {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.unlocked = true;
      this.ensureContext();
      this.playClick();
    }
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    type: OscillatorType,
    volume: number,
    delaySec = 0
  ): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.012, durationSec * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  }

  private canPlayEffect(cooldownMs = 90): boolean {
    if (!this.enabled) return false;
    const now = performance.now();
    if (now - this.lastEffectAt < cooldownMs) return false;
    this.lastEffectAt = now;
    return true;
  }

  public playClick(): void {
    if (!this.canPlayEffect()) return;
    this.playTone(460, 340, 0.065, 'sine', 0.016);
  }

  public playStart(): void {
    if (!this.canPlayEffect()) return;
    this.playTone(440, 587.33, 0.09, 'sine', 0.026, 0);
    this.playTone(587.33, 880, 0.14, 'sine', 0.026, 0.07);
  }

  public playSuccess(): void {
    if (!this.canPlayEffect()) return;
    this.playTone(523.25, 523.25, 0.1, 'sine', 0.024, 0);
    this.playTone(659.25, 659.25, 0.1, 'sine', 0.024, 0.07);
    this.playTone(783.99, 783.99, 0.16, 'sine', 0.026, 0.14);
  }

  public playWarning(): void {
    if (!this.canPlayEffect()) return;
    this.playTone(320, 220, 0.12, 'sine', 0.022, 0);
    this.playTone(240, 180, 0.14, 'sine', 0.02, 0.1);
  }
}

export const soundFX = new SoundEngine();
