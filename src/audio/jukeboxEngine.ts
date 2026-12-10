import { RockolaTrack, SynthStyle, ToneSettings } from '../types/rockola';

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export class JukeboxAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bassFilter: BiquadFilterNode | null = null;
  private midFilter: BiquadFilterNode | null = null;
  private trebleFilter: BiquadFilterNode | null = null;
  private analyser: AnalyserNode | null = null;
  private crackleGain: GainNode | null = null;
  private crackleSource: AudioBufferSourceNode | null = null;

  private activeTrack: RockolaTrack | null = null;
  private isPlaying = false;
  private elapsedSec = 0;
  private lastTickTime = 0;
  private schedulerTimer: number | null = null;
  private progressTimer: number | null = null;

  private currentStep = 0;
  private nextStepTime = 0;

  private htmlAudio: HTMLAudioElement | null = null;
  private mediaSource: MediaElementAudioSourceNode | null = null;
  private currentAudioUrl: string | null = null;

  private toneSettings: ToneSettings = {
    volume: 0.78,
    bassGain: 2,
    midGain: 0,
    trebleGain: 1,
    vinylCrackle: 0.22,
  };

  private onProgressCallback: ((elapsed: number, duration: number) => void) | null = null;
  private onTrackEndedCallback: (() => void) | null = null;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.bassFilter = this.ctx.createBiquadFilter();
      this.bassFilter.type = 'lowshelf';
      this.bassFilter.frequency.value = 180;
      this.bassFilter.gain.value = this.toneSettings.bassGain;

      this.midFilter = this.ctx.createBiquadFilter();
      this.midFilter.type = 'peaking';
      this.midFilter.frequency.value = 1100;
      this.midFilter.Q.value = 0.9;
      this.midFilter.gain.value = this.toneSettings.midGain;

      this.trebleFilter = this.ctx.createBiquadFilter();
      this.trebleFilter.type = 'highshelf';
      this.trebleFilter.frequency.value = 3800;
      this.trebleFilter.gain.value = this.toneSettings.trebleGain;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.toneSettings.volume;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.78;

      this.bassFilter.connect(this.midFilter);
      this.midFilter.connect(this.trebleFilter);
      this.trebleFilter.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.startCrackleLoop();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private startCrackleLoop(): void {
    if (!this.ctx || !this.masterGain) return;
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i++) {
      const baseHiss = (Math.random() * 2 - 1) * 0.008;
      const tick = Math.random() > 0.9994 ? (Math.random() * 2 - 1) * 0.16 : 0;
      data[i] = baseHiss + tick;
    }

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2400;
    filter.Q.value = 0.7;

    this.crackleGain = this.ctx.createGain();
    this.crackleGain.gain.value = 0;

    this.crackleSource = this.ctx.createBufferSource();
    this.crackleSource.buffer = buffer;
    this.crackleSource.loop = true;

    this.crackleSource.connect(filter);
    filter.connect(this.crackleGain);
    this.crackleGain.connect(this.masterGain);
    this.crackleSource.start();
  }

  public setCallbacks(
    onProgress: (elapsed: number, duration: number) => void,
    onEnded: () => void
  ): void {
    this.onProgressCallback = onProgress;
    this.onTrackEndedCallback = onEnded;
  }

  public updateTone(settings: ToneSettings): void {
    this.toneSettings = { ...settings };
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(settings.volume, now, 0.03);
    }
    if (this.bassFilter) {
      this.bassFilter.gain.setTargetAtTime(settings.bassGain, now, 0.03);
    }
    if (this.midFilter) {
      this.midFilter.gain.setTargetAtTime(settings.midGain, now, 0.03);
    }
    if (this.trebleFilter) {
      this.trebleFilter.gain.setTargetAtTime(settings.trebleGain, now, 0.03);
    }
    if (this.crackleGain) {
      const targetCrackle = this.isPlaying ? settings.vinylCrackle * 0.45 : 0;
      this.crackleGain.gain.setTargetAtTime(targetCrackle, now, 0.08);
    }
  }

  public getFrequencyBins(targetBins = 16): number[] {
    if (!this.analyser || !this.isPlaying) {
      return new Array(targetBins).fill(0);
    }
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    const out: number[] = [];
    const step = Math.max(1, Math.floor(data.length / targetBins));
    for (let i = 0; i < targetBins; i++) {
      const idx = Math.min(data.length - 1, i * step);
      out.push(data[idx] / 255);
    }
    return out;
  }

  public playCoinClink(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const freqs = [2280, 3420, 4860];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.045);
      gain.gain.setValueAtTime(0.08, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.3);
    });
  }

  public playButtonClick(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.045);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playNeedleDrop(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.09);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  public loadAndPlay(track: RockolaTrack, startAtSec = 0): void {
    this.stopTimers();
    this.stopHtmlAudio();

    const ctx = this.ensureContext();
    this.activeTrack = track;
    this.elapsedSec = Math.max(0, Math.min(startAtSec, track.durationSec));
    this.isPlaying = true;
    this.lastTickTime = performance.now();

    if (this.crackleGain) {
      this.crackleGain.gain.setTargetAtTime(
        this.toneSettings.vinylCrackle * 0.45,
        ctx.currentTime,
        0.1
      );
    }

    this.playNeedleDrop();

    if (track.audioObjectUrl) {
      this.startHtmlAudio(track.audioObjectUrl, this.elapsedSec);
    } else if (track.arrangement) {
      this.currentStep = Math.floor(this.elapsedSec * (track.bpm / 60) * 4) % 64;
      this.nextStepTime = ctx.currentTime + 0.08;
      this.schedulerTimer = window.setInterval(() => this.scheduleSynthNotes(), 25);
    }

    this.startProgressLoop();
  }

  public togglePlayPause(): boolean {
    if (!this.activeTrack) return false;
    const ctx = this.ensureContext();

    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.isPlaying = true;
      this.lastTickTime = performance.now();
      if (this.crackleGain) {
        this.crackleGain.gain.setTargetAtTime(
          this.toneSettings.vinylCrackle * 0.45,
          ctx.currentTime,
          0.1
        );
      }
      if (this.activeTrack.audioObjectUrl && this.htmlAudio) {
        void this.htmlAudio.play();
      } else if (this.activeTrack.arrangement) {
        this.nextStepTime = ctx.currentTime + 0.05;
        this.schedulerTimer = window.setInterval(() => this.scheduleSynthNotes(), 25);
      }
      this.startProgressLoop();
      return true;
    }
  }

  public pause(): void {
    this.isPlaying = false;
    this.stopTimers();
    if (this.htmlAudio && !this.htmlAudio.paused) {
      this.htmlAudio.pause();
    }
    if (this.ctx && this.crackleGain) {
      this.crackleGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
    }
  }

  public seekTo(seconds: number): void {
    if (!this.activeTrack) return;
    const clamped = Math.max(0, Math.min(seconds, this.activeTrack.durationSec));
    this.elapsedSec = clamped;
    this.lastTickTime = performance.now();

    if (this.activeTrack.audioObjectUrl && this.htmlAudio) {
      this.htmlAudio.currentTime = clamped;
    } else if (this.activeTrack.arrangement) {
      this.currentStep = Math.floor(clamped * (this.activeTrack.bpm / 60) * 4) % 64;
    }

    if (this.onProgressCallback) {
      this.onProgressCallback(this.elapsedSec, this.activeTrack.durationSec);
    }
  }

  public stop(): void {
    this.pause();
    this.elapsedSec = 0;
    this.stopHtmlAudio();
    if (this.activeTrack && this.onProgressCallback) {
      this.onProgressCallback(0, this.activeTrack.durationSec);
    }
  }

  private startHtmlAudio(url: string, startSec: number): void {
    const ctx = this.ensureContext();
    if (!this.htmlAudio) {
      this.htmlAudio = new Audio();
      this.htmlAudio.crossOrigin = 'anonymous';
      this.mediaSource = ctx.createMediaElementSource(this.htmlAudio);
      if (this.bassFilter) {
        this.mediaSource.connect(this.bassFilter);
      }
      this.htmlAudio.addEventListener('ended', () => {
        if (this.isPlaying) {
          this.isPlaying = false;
          this.stopTimers();
          if (this.onTrackEndedCallback) {
            this.onTrackEndedCallback();
          }
        }
      });
    }

    if (this.currentAudioUrl !== url) {
      this.htmlAudio.src = url;
      this.currentAudioUrl = url;
    }
    this.htmlAudio.currentTime = startSec;
    void this.htmlAudio.play();
  }

  private stopHtmlAudio(): void {
    if (this.htmlAudio && !this.htmlAudio.paused) {
      this.htmlAudio.pause();
    }
  }

  private stopTimers(): void {
    if (this.schedulerTimer !== null) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.progressTimer !== null) {
      clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }

  private startProgressLoop(): void {
    if (this.progressTimer !== null) {
      clearInterval(this.progressTimer);
    }
    this.progressTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.activeTrack) return;

      if (this.activeTrack.audioObjectUrl && this.htmlAudio) {
        this.elapsedSec = this.htmlAudio.currentTime;
        const dur = Number.isFinite(this.htmlAudio.duration)
          ? this.htmlAudio.duration
          : this.activeTrack.durationSec;
        if (this.onProgressCallback) {
          this.onProgressCallback(this.elapsedSec, dur);
        }
        return;
      }

      const now = performance.now();
      const delta = (now - this.lastTickTime) / 1000;
      this.lastTickTime = now;
      this.elapsedSec += delta;

      if (this.elapsedSec >= this.activeTrack.durationSec) {
        this.elapsedSec = this.activeTrack.durationSec;
        if (this.onProgressCallback) {
          this.onProgressCallback(this.elapsedSec, this.activeTrack.durationSec);
        }
        this.pause();
        if (this.onTrackEndedCallback) {
          this.onTrackEndedCallback();
        }
        return;
      }

      if (this.onProgressCallback) {
        this.onProgressCallback(this.elapsedSec, this.activeTrack.durationSec);
      }
    }, 100);
  }

  private scheduleSynthNotes(): void {
    if (!this.ctx || !this.isPlaying || !this.activeTrack?.arrangement) return;

    const arrangement = this.activeTrack.arrangement;
    const secondsPerBeat = 60 / this.activeTrack.bpm;
    const sixteenthDur = secondsPerBeat / 4;

    while (this.nextStepTime < this.ctx.currentTime + 0.14) {
      const barIndex = Math.floor(this.currentStep / 16) % 4;
      const stepInBar = this.currentStep % 16;

      const swingOffset =
        stepInBar % 2 === 1 ? sixteenthDur * arrangement.swing : 0;
      const playTime = this.nextStepTime + swingOffset;

      this.triggerStep(arrangement.style, barIndex, stepInBar, playTime, sixteenthDur);

      this.nextStepTime += sixteenthDur;
      this.currentStep = (this.currentStep + 1) % 64;
    }
  }

  private triggerStep(
    style: SynthStyle,
    bar: number,
    step: number,
    time: number,
    stepDur: number
  ): void {
    const arr = this.activeTrack?.arrangement;
    if (!arr || !this.ctx || !this.bassFilter) return;

    const chord = arr.chords[bar];
    const shouldPlayChord =
      (style === 'reggae' && (step === 2 || step === 6 || step === 10 || step === 14)) ||
      (style === 'cumbia' && (step === 2 || step === 6 || step === 10 || step === 14)) ||
      (style === 'cuarteto' && (step === 2 || step === 6 || step === 10 || step === 14)) ||
      (style === 'funk' && (step === 0 || step === 3 || step === 6 || step === 11)) ||
      (style === 'acidjazz' && (step === 0 || step === 3 || step === 6 || step === 10)) ||
      (style === 'jazz' && (step === 0 || step === 6 || step === 12)) ||
      (style === 'rnb' && (step === 0 || step === 6 || step === 10)) ||
      (style === 'soul' && (step === 0 || step === 6 || step === 12));

    if (shouldPlayChord && chord) {
      const chordLen =
        style === 'reggae' || style === 'cumbia' || style === 'cuarteto' || style === 'funk'
          ? stepDur * 1.15
          : stepDur * 3.4;
      this.playChordVoice(chord, style, time, chordLen);
    }

    const bassNote = arr.bassPattern[bar]?.[step];
    if (bassNote !== null && bassNote !== undefined) {
      this.playBassVoice(bassNote, style, time, stepDur * 2.1);
    }

    const melodyNote = arr.melodyPattern[bar]?.[step];
    if (melodyNote !== null && melodyNote !== undefined) {
      this.playLeadVoice(melodyNote, style, time, stepDur * 3.2);
    }

    this.playPercussionStep(style, step, time);
  }

  private playChordVoice(
    notes: number[],
    style: SynthStyle,
    time: number,
    duration: number
  ): void {
    if (!this.ctx || !this.bassFilter) return;

    notes.forEach((midi, idx) => {
      if (!this.ctx || !this.bassFilter) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type =
        style === 'funk' || style === 'acidjazz'
          ? 'sawtooth'
          : style === 'soul' || style === 'reggae'
            ? 'triangle'
            : 'sine';
      osc.frequency.setValueAtTime(midiToFreq(midi), time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(
        style === 'funk' ? 1900 : style === 'reggae' ? 1400 : 1550,
        time
      );

      const amp = style === 'funk' ? 0.036 : 0.048;
      const strum = style === 'rnb' || style === 'soul' ? idx * 0.015 : 0;

      gain.gain.setValueAtTime(0.0001, time + strum);
      gain.gain.linearRampToValueAtTime(amp, time + strum + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + strum + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.bassFilter);

      osc.start(time + strum);
      osc.stop(time + strum + duration + 0.05);
    });
  }

  private playBassVoice(
    midi: number,
    style: SynthStyle,
    time: number,
    duration: number
  ): void {
    if (!this.ctx || !this.bassFilter) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = style === 'funk' || style === 'acidjazz' ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(style === 'funk' ? 680 : 420, time);

    const amp = style === 'reggae' ? 0.25 : 0.2;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(amp, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.bassFilter);

    osc.start(time);
    osc.stop(time + duration + 0.04);
  }

  private playLeadVoice(
    midi: number,
    style: SynthStyle,
    time: number,
    duration: number
  ): void {
    if (!this.ctx || !this.bassFilter) return;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    const freq = midiToFreq(midi);
    osc.type =
      style === 'funk' || style === 'cuarteto'
        ? 'sawtooth'
        : style === 'acidjazz' || style === 'soul'
          ? 'triangle'
          : 'sine';
    osc.frequency.setValueAtTime(freq, time);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 1.003, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(
      style === 'funk' ? 2300 : style === 'jazz' ? 1600 : 1850,
      time
    );

    const amp = style === 'funk' ? 0.055 : 0.072;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(amp, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.bassFilter);

    osc.start(time);
    osc2.start(time);
    osc.stop(time + duration + 0.05);
    osc2.stop(time + duration + 0.05);
  }

  private playPercussionStep(style: SynthStyle, step: number, time: number): void {
    if (!this.ctx || !this.bassFilter) return;

    const kickSteps =
      style === 'reggae'
        ? [8] // Classic One Drop
        : style === 'cumbia' || style === 'cuarteto'
          ? [0, 4, 8, 12]
          : style === 'funk' || style === 'acidjazz'
            ? [0, 6, 8, 14]
            : [0, 8];

    if (kickSteps.includes(step)) {
      this.playKick(time, style === 'jazz' ? 0.12 : 0.19);
    }

    const snareSteps =
      style === 'reggae'
        ? [8]
        : style === 'jazz'
          ? [4, 12]
          : [4, 12];

    if (snareSteps.includes(step)) {
      if (style === 'reggae' || style === 'rnb') {
        this.playRimshot(time);
      } else {
        this.playSnare(time, style === 'jazz' ? 0.06 : 0.1);
      }
    }

    if (step % 2 === 0) {
      const accent = step % 4 === 2 ? 0.045 : 0.025;
      this.playHat(time, accent);
    }
  }

  private playKick(time: number, level: number): void {
    if (!this.ctx || !this.bassFilter) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.11);
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
    osc.connect(gain);
    gain.connect(this.bassFilter);
    osc.start(time);
    osc.stop(time + 0.18);
  }

  private playRimshot(time: number): void {
    if (!this.ctx || !this.bassFilter) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(460, time);
    osc.frequency.exponentialRampToValueAtTime(210, time + 0.03);
    gain.gain.setValueAtTime(0.075, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
    osc.connect(gain);
    gain.connect(this.bassFilter);
    osc.start(time);
    osc.stop(time + 0.05);
  }

  private playSnare(time: number, level: number): void {
    if (!this.ctx || !this.bassFilter) return;
    const bufSize = Math.floor(this.ctx.sampleRate * 0.11);
    const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.1);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.bassFilter);
    noise.start(time);
  }

  private playHat(time: number, level: number): void {
    if (!this.ctx || !this.bassFilter) return;
    const bufSize = Math.floor(this.ctx.sampleRate * 0.035);
    const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6500;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.bassFilter);
    noise.start(time);
  }
}

export const jukeboxEngine = new JukeboxAudioEngine();
