/**
 * SpeechHelper — wrapper Web Speech API dengan fallback.
 * Tidak pernah throw — kalau TTS tidak tersedia, callback langsung dipanggil.
 */

interface SpeakOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
}

let _voicesReady = false;
let _voicesPromise: Promise<SpeechSynthesisVoice[]> | null = null;

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return Promise.resolve([]);
  }
  if (_voicesReady) {
    return Promise.resolve(window.speechSynthesis.getVoices());
  }
  if (_voicesPromise) return _voicesPromise;

  _voicesPromise = new Promise<SpeechSynthesisVoice[]>((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      _voicesReady = true;
      resolve(voices);
      return;
    }
    const handler = () => {
      _voicesReady = true;
      window.speechSynthesis.onvoiceschanged = null;
      resolve(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.onvoiceschanged = handler;
    // Fallback timeout — beberapa browser tidak emit onvoiceschanged
    setTimeout(() => {
      _voicesReady = true;
      resolve(window.speechSynthesis.getVoices());
    }, 800);
  });
  return _voicesPromise;
}

export const SpeechHelper = {
  isSupported(): boolean {
    return typeof window !== "undefined" && !!window.speechSynthesis;
  },

  async speak(text: string, opts: SpeakOptions = {}): Promise<void> {
    if (!this.isSupported()) return;
    try {
      const voices = await loadVoices();
      const lang = opts.lang ?? "en-US";
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = opts.rate ?? 0.85;
      utter.pitch = opts.pitch ?? 1.05;
      const matched = voices.find((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase()));
      if (matched) utter.voice = matched;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore — caller can decide to show fallback ejaan
    }
  },

  cancel() {
    if (this.isSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  },
};
