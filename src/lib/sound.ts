import { Howl } from "howler";

type SoundKey = "click" | "correct" | "wrong" | "win" | "pop" | "whoosh";

// Use freesound-style data URIs would be too large; instead we generate short
// tones with WebAudio so we ship zero audio files. Kids still get feedback.
class ToneGenerator {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensure() {
    if (!this.ctx) {
      const AC =
        (window as unknown as { AudioContext: typeof AudioContext }).AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AC();
    }
    return this.ctx!;
  }

  setMuted(value: boolean) {
    this.muted = value;
  }

  isMuted() {
    return this.muted;
  }

  private playFreq(freq: number, duration: number, type: OscillatorType = "sine", gain = 0.18) {
    if (this.muted) return;
    try {
      const ctx = this.ensure();
      if (ctx.state === "suspended") void ctx.resume();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      g.gain.setValueAtTime(gain, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // ignore audio errors
    }
  }

  private sequence(notes: { f: number; d: number; t?: OscillatorType; g?: number }[]) {
    if (this.muted) return;
    const ctx = this.ensure();
    let when = ctx.currentTime;
    for (const n of notes) {
      try {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = n.t ?? "triangle";
        osc.frequency.setValueAtTime(n.f, when);
        const gain = n.g ?? 0.2;
        g.gain.setValueAtTime(gain, when);
        g.gain.exponentialRampToValueAtTime(0.0001, when + n.d);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(when);
        osc.stop(when + n.d);
      } catch {
        // ignore
      }
      when += n.d * 0.85;
    }
  }

  play(key: SoundKey) {
    switch (key) {
      case "click":
        this.playFreq(680, 0.08, "triangle", 0.12);
        break;
      case "pop":
        this.playFreq(900, 0.1, "sine", 0.15);
        break;
      case "whoosh":
        this.playFreq(220, 0.18, "sawtooth", 0.08);
        break;
      case "correct":
        this.sequence([
          { f: 660, d: 0.12, t: "triangle" },
          { f: 880, d: 0.16, t: "triangle" },
        ]);
        break;
      case "wrong":
        this.sequence([
          { f: 320, d: 0.16, t: "sine", g: 0.16 },
          { f: 240, d: 0.18, t: "sine", g: 0.16 },
        ]);
        break;
      case "win":
        this.sequence([
          { f: 523, d: 0.14, t: "triangle" },
          { f: 659, d: 0.14, t: "triangle" },
          { f: 784, d: 0.16, t: "triangle" },
          { f: 1046, d: 0.28, t: "triangle" },
        ]);
        break;
    }
  }
}

const tones = new ToneGenerator();

// Keep Howl as a dependency placeholder for future audio asset support.
// (Imported to ensure the dep is wired; not used directly yet.)
void Howl;

const STORAGE_KEY = "kidzzone:muted";

export const SoundManager = {
  init() {
    try {
      const m = localStorage.getItem(STORAGE_KEY);
      tones.setMuted(m === "1");
    } catch {
      // ignore
    }
  },
  play(key: SoundKey) {
    tones.play(key);
  },
  toggleMute() {
    const next = !tones.isMuted();
    tones.setMuted(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    } catch {
      // ignore
    }
    return next;
  },
  isMuted() {
    return tones.isMuted();
  },
};
