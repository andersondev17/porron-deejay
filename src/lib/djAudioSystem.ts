// Web Audio API DJ Deck and Synthesizer Engine
class DJAudioSystem {
  ctx: AudioContext | null = null;
  beatInterval: ReturnType<typeof setInterval> | null = null;
  isBeatPlaying: boolean = false;
  tempo: number = 124;

  init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
  }

  playAirhorn() {
    this.init();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const freqs = [350, 440, 520, 660];
    freqs.forEach(f => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.05, now + 0.15);
      osc.frequency.exponentialRampToValueAtTime(f * 0.95, now + 0.4);
      osc.frequency.exponentialRampToValueAtTime(f, now + 0.8);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
      gain.gain.setValueAtTime(0.12, now + 0.25);
      gain.gain.setValueAtTime(0, now + 0.27);
      gain.gain.setValueAtTime(0.12, now + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.95);
    });
  }

  playBassDrop() {
    this.init();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 1.6);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.7, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.7);
  }

  playScratch() {
    this.init();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.linearRampToValueAtTime(1300, now + 0.08);
    osc.frequency.linearRampToValueAtTime(250, now + 0.16);
    osc.frequency.linearRampToValueAtTime(1400, now + 0.24);
    osc.frequency.linearRampToValueAtTime(100, now + 0.38);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.04);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.16);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.24);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.42);
  }

  playVoiceTag() {
    this.init();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const notes = [130, 160, 200, 150];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.75, now + idx * 0.11 + 0.09);

      gain.gain.setValueAtTime(0, now + idx * 0.11);
      gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.11 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.15);
    });
  }

  toggleBeat(tempo: number, onStep: (step: number) => void, onBeatToggle: (playing: boolean) => void) {
    this.init();
    if (!this.ctx) return;
    const ctx = this.ctx;
    this.tempo = tempo;

    if (this.isBeatPlaying) {
      if (this.beatInterval) clearInterval(this.beatInterval);
      this.isBeatPlaying = false;
      onBeatToggle(false);
      return;
    }

    this.isBeatPlaying = true;
    onBeatToggle(true);
    let step = 0;
    const stepDuration = 60 / this.tempo / 4;

    this.beatInterval = setInterval(() => {
      const now = ctx.currentTime;
      onStep(step);

      const kickSteps = [0, 4, 8, 12];
      const snareSteps = [3, 6, 11, 14];
      const hatSteps = [2, 6, 10, 14];

      if (kickSteps.includes(step)) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(45, now + 0.08);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      }

      if (snareSteps.includes(step)) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.07);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.11);
      }

      if (hatSteps.includes(step)) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(8000, now);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.04);
      }

      step = (step + 1) % 16;
    }, stepDuration * 1000);
  }

  stopBeat() {
    if (this.beatInterval) {
      clearInterval(this.beatInterval);
      this.isBeatPlaying = false;
    }
  }
}

// Instantiate Global DJ Audio Controller
export const djAudio = new DJAudioSystem();
