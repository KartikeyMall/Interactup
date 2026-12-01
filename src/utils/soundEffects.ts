// Synthesized Web Audio API sound effects engine (zero external audio dependencies)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private lastHoverAt = 0;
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

  public playHover(): void {
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 70) return;
    this.lastHoverAt = nowMs;
    this.playTone(620, 780, 0.045, 'sine', 0.025);
  }

  public playArrowHover(): void {
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 65) return;
    this.lastHoverAt = nowMs;
    // Crisp two-step air-whoosh harmonic tick for arrow links/buttons
    this.playTone(540, 880, 0.06, 'triangle', 0.03);
    this.playTone(980, 1240, 0.045, 'sine', 0.02, 0.02);
  }

  public playClick(): void {
    this.playTone(460, 260, 0.065, 'triangle', 0.05);
  }

  public playStart(): void {
    this.playTone(440, 587.33, 0.09, 'sine', 0.055, 0);
    this.playTone(587.33, 880, 0.14, 'sine', 0.055, 0.07);
  }

  public playSuccess(): void {
    this.playTone(523.25, 523.25, 0.1, 'sine', 0.05, 0);
    this.playTone(659.25, 659.25, 0.1, 'sine', 0.05, 0.07);
    this.playTone(783.99, 783.99, 0.16, 'sine', 0.055, 0.14);
  }

  public playWarning(): void {
    this.playTone(320, 220, 0.12, 'triangle', 0.05, 0);
    this.playTone(240, 180, 0.14, 'triangle', 0.045, 0.1);
  }
}

export const soundFX = new SoundEngine();
