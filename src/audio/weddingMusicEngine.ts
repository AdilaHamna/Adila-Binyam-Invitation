/**
 * Romantic Instrumental Wedding Music Engine
 * Soft Felt Piano & Expressive Legato Violin Ensemble (D Major, ~68 BPM)
 * Pure Web Audio API synthesis with warm stereo hall reverb — zero broken external links,
 * strictly initiated only upon explicit visitor interaction.
 */

// MIDI note number to frequency in Hz
function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

interface ChordBar {
  bass: number;
  arp: number[]; // 6-8 gentle piano notes across the bar (4 beats)
  pad: number[]; // warm sustained string harmony
  violin: Array<{ beat: number; note: number; duration: number; gain?: number }>;
}

/**
 * 16-bar original romantic wedding composition in D Major
 * Inspired by timeless bridal piano & violin ballads
 */
const COMPOSITION: ChordBar[] = [
  // Phrase 1: Gentle luminous opening (Piano + whisper-soft strings)
  {
    bass: 50, // D3
    arp: [50, 57, 62, 66, 69, 66, 62, 57],
    pad: [50, 57, 66],
    violin: [{ beat: 0.5, note: 78, duration: 3.3, gain: 0.52 }], // F#5
  },
  {
    bass: 49, // C#3 (A/C#)
    arp: [49, 57, 61, 64, 69, 64, 61, 57],
    pad: [49, 57, 64],
    violin: [
      { beat: 0, note: 76, duration: 2.0, gain: 0.55 }, // E5
      { beat: 2.0, note: 73, duration: 1.9, gain: 0.48 }, // C#5
    ],
  },
  {
    bass: 47, // B2 (Bm7)
    arp: [47, 54, 59, 62, 66, 62, 59, 54],
    pad: [47, 54, 62],
    violin: [{ beat: 0, note: 74, duration: 3.8, gain: 0.58 }], // D5
  },
  {
    bass: 42, // F#2 (F#m7)
    arp: [42, 49, 54, 57, 61, 64, 61, 57],
    pad: [45, 54, 61],
    violin: [
      { beat: 0, note: 73, duration: 2.2, gain: 0.52 }, // C#5
      { beat: 2.2, note: 69, duration: 1.7, gain: 0.45 }, // A4
    ],
  },
  // Phrase 2: Warm blossom into Gmaj7 -> D/F# -> Em9 -> A7sus4
  {
    bass: 43, // G2 (Gmaj7)
    arp: [43, 50, 55, 59, 62, 66, 62, 59],
    pad: [43, 55, 62],
    violin: [
      { beat: 0, note: 71, duration: 2.4, gain: 0.58 }, // B4
      { beat: 2.4, note: 74, duration: 1.5, gain: 0.54 }, // D5
    ],
  },
  {
    bass: 42, // F#2 (D/F#)
    arp: [42, 50, 54, 57, 62, 66, 62, 57],
    pad: [42, 54, 62],
    violin: [
      { beat: 0, note: 78, duration: 2.5, gain: 0.62 }, // F#5
      { beat: 2.5, note: 76, duration: 1.4, gain: 0.54 }, // E5
    ],
  },
  {
    bass: 40, // E2 (Em9)
    arp: [40, 47, 52, 55, 59, 62, 66, 62],
    pad: [40, 52, 59],
    violin: [
      { beat: 0, note: 74, duration: 2.0, gain: 0.56 }, // D5
      { beat: 2.0, note: 76, duration: 1.9, gain: 0.58 }, // E5
    ],
  },
  {
    bass: 45, // A2 (A7sus4 -> A)
    arp: [45, 52, 57, 62, 64, 61, 57, 52],
    pad: [45, 52, 61],
    violin: [{ beat: 0, note: 73, duration: 3.6, gain: 0.55 }], // C#5
  },
  // Phrase 3: Soaring romantic bridge (higher expressive violin register)
  {
    bass: 50, // D3 (Dmaj9)
    arp: [50, 57, 62, 64, 66, 69, 66, 62],
    pad: [50, 57, 66],
    violin: [
      { beat: 0, note: 81, duration: 2.5, gain: 0.64 }, // A5
      { beat: 2.5, note: 78, duration: 1.4, gain: 0.58 }, // F#5
    ],
  },
  {
    bass: 49, // C#3 (A/C#)
    arp: [49, 57, 61, 64, 69, 73, 69, 64],
    pad: [49, 57, 64],
    violin: [
      { beat: 0, note: 76, duration: 2.2, gain: 0.6 }, // E5
      { beat: 2.2, note: 78, duration: 1.7, gain: 0.58 }, // F#5
    ],
  },
  {
    bass: 47, // B2 (Bm9)
    arp: [47, 54, 59, 61, 62, 66, 62, 59],
    pad: [47, 54, 62],
    violin: [
      { beat: 0, note: 83, duration: 2.4, gain: 0.62 }, // B5
      { beat: 2.4, note: 81, duration: 1.5, gain: 0.58 }, // A5
    ],
  },
  {
    bass: 45, // A2 (D/A)
    arp: [45, 50, 57, 62, 66, 69, 66, 62],
    pad: [45, 57, 66],
    violin: [{ beat: 0, note: 78, duration: 3.8, gain: 0.6 }], // F#5
  },
  // Phrase 4: Tender resolution home
  {
    bass: 43, // G2 (Gmaj9)
    arp: [43, 50, 55, 59, 62, 66, 69, 66],
    pad: [43, 55, 62],
    violin: [
      { beat: 0, note: 79, duration: 2.0, gain: 0.62 }, // G5
      { beat: 2.0, note: 78, duration: 1.9, gain: 0.58 }, // F#5
    ],
  },
  {
    bass: 42, // F#2 (D/F#)
    arp: [42, 50, 54, 57, 62, 66, 62, 57],
    pad: [42, 54, 62],
    violin: [
      { beat: 0, note: 76, duration: 1.8, gain: 0.56 }, // E5
      { beat: 1.8, note: 74, duration: 2.1, gain: 0.58 }, // D5
    ],
  },
  {
    bass: 40, // E2 (Em7 -> A13)
    arp: [40, 47, 52, 55, 57, 61, 64, 61],
    pad: [45, 55, 61],
    violin: [
      { beat: 0, note: 76, duration: 2.2, gain: 0.55 }, // E5
      { beat: 2.2, note: 73, duration: 1.7, gain: 0.5 }, // C#5
    ],
  },
  {
    bass: 50, // D3 (Dmaj7 home cadence)
    arp: [50, 57, 62, 66, 69, 74, 69, 66],
    pad: [50, 57, 66],
    violin: [{ beat: 0, note: 74, duration: 3.9, gain: 0.56 }], // D5
  },
];

export class WeddingMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private schedulerTimer: number | null = null;
  private isPlayingState = false;
  private currentBarIndex = 0;
  private nextBarStartTime = 0;
  private readonly bpm = 64; // Slow, deeply romantic wedding tempo
  private readonly beatsPerBar = 4;

  private createWarmReverbImpulse(ctx: AudioContext, duration = 3.0, decay = 2.6): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      let lastSample = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        // Exponential decay with soft early reflections
        const env = Math.pow(1 - t, decay);
        const white = Math.random() * 2 - 1;
        // Gentle single-pole lowpass smoothing to keep reverb lush & velvet warm
        lastSample = lastSample * 0.72 + white * 0.28;
        channelData[i] = lastSample * env * 0.55;
      }
    }
    return impulse;
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

      // Gentle master warm tone filter
      const masterTone = ctx.createBiquadFilter();
      masterTone.type = 'lowpass';
      masterTone.frequency.setValueAtTime(4200, ctx.currentTime);
      masterTone.Q.setValueAtTime(0.5, ctx.currentTime);

      const dryGain = ctx.createGain();
      dryGain.gain.setValueAtTime(0.58, ctx.currentTime);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.62, ctx.currentTime);

      const convolver = ctx.createConvolver();
      convolver.buffer = this.createWarmReverbImpulse(ctx, 3.1, 2.7);

      dryGain.connect(masterTone);
      convolver.connect(wetGain);
      wetGain.connect(masterTone);
      masterTone.connect(masterGain);
      masterGain.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = masterGain;
      this.dryGain = dryGain;
      this.convolver = convolver;
    }
    return this.ctx;
  }

  /**
   * Soft Felt Grand Piano note voice
   */
  private triggerPianoNote(midi: number, startTime: number, duration: number, velocity = 0.22) {
    if (!this.ctx || !this.dryGain || !this.convolver) return;
    const ctx = this.ctx;
    const freq = midiToFreq(midi);

    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.setValueAtTime(0.7, startTime);
    // Warm hammer transient then velvet decay
    filter.frequency.setValueAtTime(Math.min(freq * 4.2, 2600), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 420), startTime + duration * 0.85);

    // Stereo gentle panning across piano keyboard
    let outputTarget: AudioNode = noteGain;
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      const panVal = Math.max(-0.42, Math.min(0.42, (midi - 62) / 36));
      panner.pan.setValueAtTime(panVal, startTime);
      noteGain.connect(panner);
      outputTarget = panner;
    }

    outputTarget.connect(this.dryGain);
    outputTarget.connect(this.convolver);

    // Soft felt attack & natural piano resonance tail
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(velocity, startTime + 0.028);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.45, startTime + 0.55);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    // Fundamental warm triangle + soft sine harmonic body
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, startTime);

    const gain1 = ctx.createGain();
    gain1.gain.setValueAtTime(0.75, startTime);
    const gain2 = ctx.createGain();
    gain2.gain.setValueAtTime(0.2, startTime);
    const gain3 = ctx.createGain();
    gain3.gain.setValueAtTime(0.05, startTime);

    osc1.connect(gain1);
    osc2.connect(gain2);
    osc3.connect(gain3);
    gain1.connect(filter);
    gain2.connect(filter);
    gain3.connect(filter);
    filter.connect(noteGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);

    const stopAt = startTime + duration + 0.08;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  /**
   * Warm Sustained String Ensemble Pad (Viola / Cello cushion)
   */
  private triggerStringPad(midi: number, startTime: number, duration: number, velocity = 0.055) {
    if (!this.ctx || !this.dryGain || !this.convolver) return;
    const ctx = this.ctx;
    const freq = midiToFreq(midi);

    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1050, startTime);
    filter.Q.setValueAtTime(0.6, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + Math.min(1.2, duration * 0.35));
    env.gain.setValueAtTime(velocity * 0.9, startTime + duration * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.5);

    const oscA = ctx.createOscillator();
    oscA.type = 'sawtooth';
    oscA.frequency.setValueAtTime(freq, startTime);
    oscA.detune.setValueAtTime(-5.5, startTime);

    const oscB = ctx.createOscillator();
    oscB.type = 'triangle';
    oscB.frequency.setValueAtTime(freq, startTime);
    oscB.detune.setValueAtTime(5.5, startTime);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(env);
    env.connect(this.convolver); // Mostly wet reverb for heavenly orchestral halo
    env.connect(this.dryGain);

    oscA.start(startTime);
    oscB.start(startTime);
    const stopAt = startTime + duration + 0.55;
    oscA.stop(stopAt);
    oscB.stop(stopAt);
  }

  /**
   * Expressive Solo Legato Violin Voice with warm body resonance & delayed vibrato
   */
  private triggerViolinNote(midi: number, startTime: number, duration: number, velocity = 0.11) {
    if (!this.ctx || !this.dryGain || !this.convolver) return;
    const ctx = this.ctx;
    const freq = midiToFreq(midi);

    const env = ctx.createGain();
    const attack = Math.min(0.65, duration * 0.32);
    const release = 0.65;

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + attack);
    env.gain.linearRampToValueAtTime(velocity * 0.88, startTime + duration * 0.75);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + release);

    // Violin wooden body warmth filter chain
    const bodyLowpass = ctx.createBiquadFilter();
    bodyLowpass.type = 'lowpass';
    bodyLowpass.frequency.setValueAtTime(2150, startTime);
    bodyLowpass.Q.setValueAtTime(0.85, startTime);

    const bodyFormant = ctx.createBiquadFilter();
    bodyFormant.type = 'peaking';
    bodyFormant.frequency.setValueAtTime(760, startTime);
    bodyFormant.Q.setValueAtTime(1.4, startTime);
    bodyFormant.gain.setValueAtTime(3.2, startTime);

    // Expressive vibrato LFO fading in gracefully after bow onset
    const vibOsc = ctx.createOscillator();
    vibOsc.type = 'sine';
    vibOsc.frequency.setValueAtTime(5.1, startTime);

    const vibGain = ctx.createGain();
    vibGain.gain.setValueAtTime(0.0001, startTime);
    vibGain.gain.linearRampToValueAtTime(freq * 0.0085, startTime + Math.min(0.9, duration * 0.45));

    vibOsc.connect(vibGain);

    // Dual layered violin strings (rich sawtooth + pure triangle warmth)
    const vOsc1 = ctx.createOscillator();
    vOsc1.type = 'sawtooth';
    vOsc1.frequency.setValueAtTime(freq, startTime);
    vOsc1.detune.setValueAtTime(-3, startTime);

    const vOsc2 = ctx.createOscillator();
    vOsc2.type = 'triangle';
    vOsc2.frequency.setValueAtTime(freq, startTime);
    vOsc2.detune.setValueAtTime(3, startTime);

    vibGain.connect(vOsc1.frequency);
    vibGain.connect(vOsc2.frequency);

    const mix1 = ctx.createGain();
    mix1.gain.setValueAtTime(0.42, startTime);
    const mix2 = ctx.createGain();
    mix2.gain.setValueAtTime(0.68, startTime);

    vOsc1.connect(mix1);
    vOsc2.connect(mix2);
    mix1.connect(bodyFormant);
    mix2.connect(bodyFormant);
    bodyFormant.connect(bodyLowpass);
    bodyLowpass.connect(env);

    // Slightly right-of-center chamber placement
    let outputTarget: AudioNode = env;
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(0.18, startTime);
      env.connect(panner);
      outputTarget = panner;
    }

    outputTarget.connect(this.dryGain);
    outputTarget.connect(this.convolver);

    const stopAt = startTime + duration + release + 0.1;
    vibOsc.start(startTime);
    vOsc1.start(startTime);
    vOsc2.start(startTime);

    vibOsc.stop(stopAt);
    vOsc1.stop(stopAt);
    vOsc2.stop(stopAt);
  }

  private scheduleBar(bar: ChordBar, barStartTime: number) {
    const beatSec = 60 / this.bpm;
    const barDuration = beatSec * this.beatsPerBar;

    // 1. Warm left-hand bass note on beat 1 (resonates entire bar)
    this.triggerPianoNote(bar.bass, barStartTime, barDuration * 1.15, 0.2);

    // 2. Flowing eighth-note felt piano arpeggio with subtle human rubato & dynamics
    const stepSec = beatSec / 2;
    bar.arp.forEach((midi, idx) => {
      const microRubato = (idx % 2 === 1 ? 0.012 : 0) + Math.sin(idx * 1.3) * 0.008;
      const noteStart = barStartTime + idx * stepSec + microRubato;
      const phraseDynamic = 0.14 + Math.sin((idx / bar.arp.length) * Math.PI) * 0.065;
      const noteLen = Math.max(1.6, (bar.arp.length - idx) * stepSec * 0.72);
      this.triggerPianoNote(midi, noteStart, noteLen, phraseDynamic);
    });

    // 3. Soft chamber string pad underneath
    bar.pad.forEach((midi) => {
      this.triggerStringPad(midi, barStartTime + 0.05, barDuration * 0.98, 0.042);
    });

    // 4. Expressive solo violin lyrical line
    bar.violin.forEach((v) => {
      const vStart = barStartTime + v.beat * beatSec;
      const vDur = v.duration * beatSec;
      this.triggerViolinNote(v.note, vStart, vDur, (v.gain ?? 0.55) * 0.16);
    });
  }

  private runScheduler() {
    if (!this.isPlayingState || !this.ctx) return;

    const beatSec = 60 / this.bpm;
    const barDuration = beatSec * this.beatsPerBar;

    // Look ahead 1.8 seconds so bar transitions are rock-solid
    while (this.nextBarStartTime < this.ctx.currentTime + 1.8) {
      const bar = COMPOSITION[this.currentBarIndex % COMPOSITION.length];
      this.scheduleBar(bar, this.nextBarStartTime);
      this.nextBarStartTime += barDuration;
      this.currentBarIndex = (this.currentBarIndex + 1) % COMPOSITION.length;
    }
  }

  public async play(): Promise<void> {
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (this.isPlayingState) return;
    this.isPlayingState = true;

    const now = ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.82, now + 1.4);
    }

    this.nextBarStartTime = now + 0.08;
    this.runScheduler();
    this.schedulerTimer = window.setInterval(() => this.runScheduler(), 400);
  }

  public pause(): void {
    if (!this.isPlayingState || !this.ctx) return;
    this.isPlayingState = false;

    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    const now = this.ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.75);
    }

    // Suspend context softly after fade-out completes
    window.setTimeout(() => {
      if (!this.isPlayingState && this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    }, 820);
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlayingState) {
      this.pause();
      return false;
    } else {
      await this.play();
      return true;
    }
  }

  public get isPlaying(): boolean {
    return this.isPlayingState;
  }

  public destroy(): void {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
