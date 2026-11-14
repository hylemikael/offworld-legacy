// src/utils/audio.ts
// Sophisticated, lightweight Web Audio API Sound System for OFFWORLD LEGACY
// 100% procedural sound design: 0 KB asset footprint, 0 latency, zero external libraries.

export interface AudioSettings {
  muted: boolean;
  volume: number; // 0.0 to 1.0
  ambienceEnabled: boolean;
}

class SoundSystem {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambienceGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private footstepGain: GainNode | null = null;

  // Ambience nodes
  private humOsc1: OscillatorNode | null = null;
  private humOsc2: OscillatorNode | null = null;
  private harmonicOsc: OscillatorNode | null = null;
  private humFilter: BiquadFilterNode | null = null;
  private ventSource: AudioBufferSourceNode | null = null;
  private ventFilter: BiquadFilterNode | null = null;
  private ventLfo: OscillatorNode | null = null;
  private isAmbienceRunning: boolean = false;

  // Audio settings
  private volume: number = 0.75;
  private muted: boolean = false;
  private isInitialized: boolean = false;
  private lastFootstepTime: number = 0;
  private lastProximityTime: number = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const savedVol = sessionStorage.getItem('offworld_volume');
        const savedMuted = sessionStorage.getItem('offworld_muted');
        if (savedVol !== null) {
          const parsed = parseFloat(savedVol);
          if (!isNaN(parsed) && parsed >= 0 && parsed <= 1) {
            this.volume = parsed;
          }
        }
        if (savedMuted !== null) {
          this.muted = savedMuted === 'true';
        }
      } catch {
        // sessionStorage not accessible
      }
    }
  }

  public init() {
    if (this.isInitialized || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master output gain
      this.masterGain = this.ctx.createGain();
      const initialGain = this.muted ? 0.0001 : Math.max(0.0001, this.volume);
      this.masterGain.gain.setValueAtTime(initialGain, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Ambience bus
      this.ambienceGain = this.ctx.createGain();
      this.ambienceGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.ambienceGain.connect(this.masterGain);

      // SFX bus
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(0.75, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);

      // Footstep bus
      this.footstepGain = this.ctx.createGain();
      this.footstepGain.gain.setValueAtTime(0.40, this.ctx.currentTime);
      this.footstepGain.connect(this.masterGain);

      this.isInitialized = true;
    } catch {
      // AudioContext unavailable
    }
  }

  private ensureContext(): AudioContext | null {
    if (!this.ctx) {
      this.init();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // =========================================================================
  // 1. MUSEUM AMBIENCE (Life support ventilation & distant station resonance)
  // =========================================================================
  public startAmbience() {
    const ctx = this.ensureContext();
    if (!ctx || !this.ambienceGain || this.isAmbienceRunning) return;

    try {
      // 1. Ventilation Pink Noise Generator (Simulating ISS life support airflow)
      const bufferSize = ctx.sampleRate * 4;
      const pinkBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = pinkBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.038;
        b6 = white * 0.115926;
      }

      this.ventSource = ctx.createBufferSource();
      this.ventSource.buffer = pinkBuffer;
      this.ventSource.loop = true;

      // Ventilation Bandpass Filter
      this.ventFilter = ctx.createBiquadFilter();
      this.ventFilter.type = 'bandpass';
      this.ventFilter.frequency.setValueAtTime(320, ctx.currentTime);
      this.ventFilter.Q.setValueAtTime(1.2, ctx.currentTime);

      // Gentle LFO modulating airflow filter
      this.ventLfo = ctx.createOscillator();
      this.ventLfo.type = 'sine';
      this.ventLfo.frequency.setValueAtTime(0.12, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(45, ctx.currentTime);
      this.ventLfo.connect(lfoGain);
      lfoGain.connect(this.ventFilter.frequency);
      this.ventLfo.start();

      const ventGain = ctx.createGain();
      ventGain.gain.setValueAtTime(0.045, ctx.currentTime);
      this.ventSource.connect(this.ventFilter);
      this.ventFilter.connect(ventGain);
      ventGain.connect(this.ambienceGain);
      this.ventSource.start();

      // 2. Deep Sub-Bass Spacecraft Resonance (48 Hz & 52.4 Hz detuned sines)
      this.humFilter = ctx.createBiquadFilter();
      this.humFilter.type = 'lowpass';
      this.humFilter.frequency.setValueAtTime(120, ctx.currentTime);
      this.humFilter.Q.setValueAtTime(2.5, ctx.currentTime);

      this.humOsc1 = ctx.createOscillator();
      this.humOsc1.type = 'sine';
      this.humOsc1.frequency.setValueAtTime(48.0, ctx.currentTime);

      this.humOsc2 = ctx.createOscillator();
      this.humOsc2.type = 'sine';
      this.humOsc2.frequency.setValueAtTime(52.4, ctx.currentTime);

      this.harmonicOsc = ctx.createOscillator();
      this.harmonicOsc.type = 'sine';
      this.harmonicOsc.frequency.setValueAtTime(144.0, ctx.currentTime);
      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.015, ctx.currentTime);

      this.humOsc1.connect(this.humFilter);
      this.humOsc2.connect(this.humFilter);
      this.harmonicOsc.connect(harmonicGain);
      harmonicGain.connect(this.humFilter);

      const humSubGain = ctx.createGain();
      humSubGain.gain.setValueAtTime(0.04, ctx.currentTime);
      this.humFilter.connect(humSubGain);
      humSubGain.connect(this.ambienceGain);

      this.humOsc1.start();
      this.humOsc2.start();
      this.harmonicOsc.start();

      // Smooth fade-in
      this.ambienceGain.gain.cancelScheduledValues(ctx.currentTime);
      this.ambienceGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      this.ambienceGain.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + 2.5);

      this.isAmbienceRunning = true;
    } catch {
      // Ignore audio start errors
    }
  }

  public stopAmbience() {
    if (!this.ctx || !this.ambienceGain || !this.isAmbienceRunning) return;
    try {
      const now = this.ctx.currentTime;
      this.ambienceGain.gain.cancelScheduledValues(now);
      this.ambienceGain.gain.setValueAtTime(this.ambienceGain.gain.value, now);
      this.ambienceGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

      setTimeout(() => {
        try {
          this.ventSource?.stop();
          this.ventSource?.disconnect();
          this.ventLfo?.stop();
          this.ventLfo?.disconnect();
          this.humOsc1?.stop();
          this.humOsc1?.disconnect();
          this.humOsc2?.stop();
          this.humOsc2?.disconnect();
          this.harmonicOsc?.stop();
          this.harmonicOsc?.disconnect();
        } catch {}
        this.isAmbienceRunning = false;
      }, 1300);
    } catch {
      this.isAmbienceRunning = false;
    }
  }

  public toggleAmbience(): boolean {
    if (this.isAmbienceRunning) {
      this.stopAmbience();
      return false;
    } else {
      this.startAmbience();
      return true;
    }
  }

  // =========================================================================
  // 2. MOVEMENT SOUNDS (Polished Terrazzo Footsteps)
  // =========================================================================
  public playFootstep(isSprinting: boolean = false) {
    const ctx = this.ensureContext();
    if (!ctx || !this.footstepGain || this.muted) return;

    const now = ctx.currentTime;
    // Rate limit to prevent machine-gunning
    if (now - this.lastFootstepTime < (isSprinting ? 0.20 : 0.32)) return;
    this.lastFootstepTime = now;

    try {
      // 1. Friction contact noise burst (Shoe sole on smooth polished floor)
      const duration = isSprinting ? 0.032 : 0.024;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      // Slight pitch variation for natural walking
      const jitter = (Math.random() - 0.5) * 80;
      noiseFilter.frequency.setValueAtTime((isSprinting ? 950 : 750) + jitter, now);
      noiseFilter.Q.setValueAtTime(2.2, now);

      const noiseGain = ctx.createGain();
      const nVol = isSprinting ? 0.16 : 0.10;
      noiseGain.gain.setValueAtTime(nVol, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.footstepGain);
      noiseSource.start(now);
      noiseSource.stop(now + duration + 0.01);

      // 2. Subtle floor resonance thud (Low-frequency shoe heel weight transfer)
      const thudOsc = ctx.createOscillator();
      thudOsc.type = 'sine';
      const startFreq = (isSprinting ? 95 : 75) + (Math.random() - 0.5) * 8;
      thudOsc.frequency.setValueAtTime(startFreq, now);
      thudOsc.frequency.exponentialRampToValueAtTime(38, now + 0.045);

      const thudGain = ctx.createGain();
      const tVol = isSprinting ? 0.18 : 0.12;
      thudGain.gain.setValueAtTime(tVol, now);
      thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

      thudOsc.connect(thudGain);
      thudGain.connect(this.footstepGain);
      thudOsc.start(now);
      thudOsc.stop(now + 0.05);

      // Clean up nodes after playback
      setTimeout(() => {
        try {
          noiseSource.disconnect();
          noiseFilter.disconnect();
          noiseGain.disconnect();
          thudOsc.disconnect();
          thudGain.disconnect();
        } catch {}
      }, 70);
    } catch {}
  }

  // =========================================================================
  // 3. INTERACTION SOUNDS
  // =========================================================================
  // Soft harmonic chime when approaching an exhibit
  public playProximity() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;

    const now = ctx.currentTime;
    // Throttle proximity chime so it doesn't re-trigger continuously
    if (now - this.lastProximityTime < 3.0) return;
    this.lastProximityTime = now;

    try {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      const gain2 = ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'sine';
      // Harmonic interval: E5 (659.3 Hz) to G#5 (830.6 Hz)
      osc1.frequency.setValueAtTime(659.25, now);
      osc2.frequency.setValueAtTime(830.61, now + 0.06);

      gain1.gain.setValueAtTime(0.0001, now);
      gain1.gain.linearRampToValueAtTime(0.08, now + 0.02);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      gain2.gain.setValueAtTime(0.0001, now + 0.06);
      gain2.gain.linearRampToValueAtTime(0.09, now + 0.08);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

      osc1.connect(gain1);
      gain1.connect(this.sfxGain);
      osc2.connect(gain2);
      gain2.connect(this.sfxGain);

      osc1.start(now);
      osc1.stop(now + 0.3);
      osc2.start(now + 0.06);
      osc2.stop(now + 0.4);

      setTimeout(() => {
        try {
          osc1.disconnect();
          osc2.disconnect();
          gain1.disconnect();
          gain2.disconnect();
        } catch {}
      }, 450);
    } catch {}
  }

  // Subtle interactive tactile hint sound when engaging model rotation
  public playInteractionHint() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.035);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.045);

      setTimeout(() => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch {}
      }, 55);
    } catch {}
  }

  // Clean confirmation sound when pressing E
  public playInteract() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const oscHarmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.12); // D6 upward sweep

      oscHarmonic.type = 'triangle';
      oscHarmonic.frequency.setValueAtTime(1174.66, now);
      oscHarmonic.frequency.exponentialRampToValueAtTime(1760.0, now + 0.12);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

      osc.connect(filter);
      oscHarmonic.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.24);
      oscHarmonic.start(now);
      oscHarmonic.stop(now + 0.24);

      setTimeout(() => {
        try {
          osc.disconnect();
          oscHarmonic.disconnect();
          filter.disconnect();
          gain.disconnect();
        } catch {}
      }, 260);
    } catch {}
  }

  // Subtle sound when switching exhibit tabs
  public playTabSwitch() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.04);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.05);

      setTimeout(() => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch {}
      }, 60);
    } catch {}
  }

  // Subtle sound when opening an image in gallery lightbox
  public playImageOpen() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Camera aperture shimmer / focus sweep
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.07);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.1);

      setTimeout(() => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch {}
      }, 120);
    } catch {}
  }

  // Smooth sound when closing an exhibit
  public playCloseExhibit() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(659.25, now); // E5
      osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.15); // E4 downward

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.2);

      setTimeout(() => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch {}
      }, 220);
    } catch {}
  }

  // =========================================================================
  // 4. CONTROLS & PERSISTENCE
  // =========================================================================
  public setVolume(vol: number) {
    this.volume = Math.max(0.0, Math.min(1.0, vol));
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem('offworld_volume', this.volume.toString());
      } catch {}
    }
    if (this.masterGain && this.ctx && !this.muted) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, this.volume), now + 0.05);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem('offworld_muted', this.muted ? 'true' : 'false');
      } catch {}
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      const target = this.muted ? 0.0001 : Math.max(0.0001, this.volume);
      this.masterGain.gain.linearRampToValueAtTime(target, now + 0.05);
    }
  }

  public isMute(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public isAmbienceActive(): boolean {
    return this.isAmbienceRunning;
  }
}

export const soundSystem = new SoundSystem();
export const ambienceEngine = {
  start: () => soundSystem.startAmbience(),
  stop: () => soundSystem.stopAmbience(),
  toggle: () => soundSystem.toggleAmbience(),
  getActive: () => soundSystem.isAmbienceActive(),
};
