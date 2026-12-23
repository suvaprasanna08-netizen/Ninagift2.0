export type MelodyId = 'snow' | 'palace' | 'musicbox';

const MELODY_NOTES: Record<MelodyId, { freqs: number[]; tempoMs: number; wave: OscillatorType; label: string }> = {
  snow: {
    label: 'Тихий снег',
    wave: 'triangle',
    tempoMs: 620,
    freqs: [523.25, 493.88, 440, 392, 440, 523.25, 659.25, 587.33, 523.25, 440, 392, 329.63, 392, 440, 493.88, 523.25],
  },
  palace: {
    label: 'Сказка дворца',
    wave: 'sine',
    tempoMs: 520,
    freqs: [392, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 493.88, 440, 523.25, 659.25, 523.25, 587.33, 493.88, 392, 523.25],
  },
  musicbox: {
    label: 'Звёздная шкатулка',
    wave: 'sine',
    tempoMs: 390,
    freqs: [783.99, 659.25, 587.33, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 783.99, 880, 783.99, 659.25, 587.33, 523.25, 659.25],
  },
};

export const MELODY_OPTIONS: { id: MelodyId; label: string }[] = [
  { id: 'snow', label: 'Тихий снег' },
  { id: 'palace', label: 'Сказка дворца' },
  { id: 'musicbox', label: 'Звёздная шкатулка' },
];

class WinterAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private melodyTimer: number | null = null;
  private melodyStep = 0;
  private currentMelody: MelodyId = 'snow';
  private isMuted = false;
  private volume = 0.42;
  private musicPlaying = false;
  private fireSource: AudioBufferSourceNode | null = null;
  private fireGain: GainNode | null = null;
  private windSource: AudioBufferSourceNode | null = null;
  private windGain: GainNode | null = null;
  private fireEnabled = false;
  private windEnabled = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public getVolume() {
    return this.volume;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public getMuted() {
    return this.isMuted;
  }

  public setMelody(id: MelodyId) {
    this.currentMelody = id;
    this.melodyStep = 0;
    if (this.musicPlaying) {
      this.stopMusicLoop();
      this.startMusicLoop();
    }
  }

  public getMelody() {
    return this.currentMelody;
  }

  public isMusicPlaying() {
    return this.musicPlaying;
  }

  public toggleMusic(play?: boolean): boolean {
    const next = play !== undefined ? play : !this.musicPlaying;
    this.musicPlaying = next;
    if (next) {
      this.ensureContext();
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
    return this.musicPlaying;
  }

  private startMusicLoop() {
    this.stopMusicLoop();
    const cfg = MELODY_NOTES[this.currentMelody];
    const tick = () => {
      if (!this.musicPlaying) return;
      const ctx = this.ensureContext();
      if (ctx && this.masterGain && !this.isMuted) {
        const freq = cfg.freqs[this.melodyStep % cfg.freqs.length];
        this.playPianoNote(freq, cfg.wave, 0.11, 1.5);
        // Gentle bass harmony on bar start
        if (this.melodyStep % 4 === 0) {
          this.playPianoNote(freq / 2, 'sine', 0.07, 2.6);
        }
        this.melodyStep++;
      }
      this.melodyTimer = window.setTimeout(tick, cfg.tempoMs);
    };
    tick();
  }

  private stopMusicLoop() {
    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
  }

  private createNoiseBuffer(ctx: AudioContext, seconds = 3): AudioBuffer {
    const len = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 3.0;
    }
    return buffer;
  }

  public toggleFireplace(enable?: boolean): boolean {
    const next = enable !== undefined ? enable : !this.fireEnabled;
    this.fireEnabled = next;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    if (next) {
      if (!this.fireSource) {
        const src = ctx.createBufferSource();
        src.buffer = this.createNoiseBuffer(ctx, 4);
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 380;
        const gain = ctx.createGain();
        gain.gain.value = 0.09;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        src.start();
        this.fireSource = src;
        this.fireGain = gain;
      } else if (this.fireGain) {
        this.fireGain.gain.setTargetAtTime(0.09, ctx.currentTime, 0.2);
      }
    } else if (this.fireGain) {
      this.fireGain.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
    }
    return this.fireEnabled;
  }

  public toggleWind(enable?: boolean): boolean {
    const next = enable !== undefined ? enable : !this.windEnabled;
    this.windEnabled = next;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    if (next) {
      if (!this.windSource) {
        const src = ctx.createBufferSource();
        src.buffer = this.createNoiseBuffer(ctx, 4);
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 460;
        filter.Q.value = 1.6;
        const gain = ctx.createGain();
        gain.gain.value = 0.05;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        src.start();
        this.windSource = src;
        this.windGain = gain;
      } else if (this.windGain) {
        this.windGain.gain.setTargetAtTime(0.05, ctx.currentTime, 0.2);
      }
    } else if (this.windGain) {
      this.windGain.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
    }
    return this.windEnabled;
  }

  public playPianoNote(freq: number, wave: OscillatorType = 'triangle', peak = 0.16, duration = 1.4) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    const overtone = ctx.createGain();
    overtone.gain.value = 0.18;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    osc2.connect(overtone);
    overtone.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  public playGiftOpen() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      window.setTimeout(() => this.playPianoNote(f, 'sine', 0.14, 1.5), idx * 95);
    });
  }

  public playBell() {
    this.playPianoNote(1174.66, 'sine', 0.12, 2.2);
    window.setTimeout(() => this.playPianoNote(1760, 'sine', 0.07, 1.6), 40);
  }

  public playPageTurn() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;
    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(ctx, 0.25);
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 900;
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.24);
  }

  public playStarChime() {
    [880, 1174.66, 1396.91, 1760].forEach((f, i) => {
      window.setTimeout(() => this.playPianoNote(f, 'sine', 0.1, 1.1), i * 65);
    });
  }

  public playFirework() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;
    const now = ctx.currentTime;
    // Soft low boom
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.35);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.44);
    // Shimmer crackle
    const sparkle = [1318.5, 1568, 1760, 2093];
    sparkle.forEach((f, i) => {
      window.setTimeout(() => this.playPianoNote(f, 'sine', 0.035, 0.7), 90 + i * 55);
    });
  }

  public playPurr() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 54;
    lfo.frequency.value = 24;
    lfoGain.gain.value = 0.04;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.15);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
    lfo.connect(lfoGain);
    lfoGain.connect(g.gain);
    osc.connect(g);
    g.connect(this.masterGain);
    lfo.start(now);
    osc.start(now);
    lfo.stop(now + 1.2);
    osc.stop(now + 1.2);
  }
}

export const winterAudio = new WinterAudioEngine();
