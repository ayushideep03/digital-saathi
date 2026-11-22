import type { RecognitionErrorCode, RecognitionHandlers, SpeakOptions, SpeechRecognizer, SpeechSynth } from './types';

/* Minimal typings for the Web Speech API (not in lib.dom for all browsers). */
interface SRResultEvent { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }
interface SRErrorEvent { error: string }
interface SRInstance {
  lang: string; interimResults: boolean; continuous: boolean; maxAlternatives: number;
  onstart: (() => void) | null; onresult: ((e: SRResultEvent) => void) | null;
  onerror: ((e: SRErrorEvent) => void) | null; onend: (() => void) | null;
  start(): void; stop(): void; abort(): void;
}
type SRCtor = new () => SRInstance;

function getCtor(): SRCtor | undefined {
  if (typeof window === 'undefined') return undefined;
  const w = window as unknown as { SpeechRecognition?: SRCtor; webkitSpeechRecognition?: SRCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

function mapError(e: string): RecognitionErrorCode {
  switch (e) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'permission-denied';
    case 'no-speech': return 'no-speech';
    case 'network': return 'network';
    case 'audio-capture': return 'audio-capture';
    case 'aborted': return 'aborted';
    default: return 'generic';
  }
}

export class WebSpeechRecognizer implements SpeechRecognizer {
  private rec: SRInstance | null = null;
  get supported() { return !!getCtor(); }

  start(locale: string, h: RecognitionHandlers) {
    const Ctor = getCtor();
    if (!Ctor) { h.onError('not-supported'); return; }
    this.abort();
    const rec = new Ctor();
    rec.lang = locale;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    let finalText = '';
    let failed = false;
    rec.onstart = () => h.onStart?.();
    rec.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript;
        else interim += r[0].transcript;
      }
      if (interim) h.onInterim?.(finalText + interim);
    };
    rec.onerror = (e) => {
      failed = true;
      const code = mapError(e.error);
      if (code !== 'aborted') h.onError(code);
    };
    rec.onend = () => {
      this.rec = null;
      if (!failed) {
        if (finalText.trim()) h.onResult(finalText.trim());
        else h.onError('no-speech');
      }
      h.onEnd?.();
    };
    this.rec = rec;
    try {
      rec.start();
    } catch {
      h.onError('generic');
    }
  }
  stop() { this.rec?.stop(); }
  abort() { this.rec?.abort(); this.rec = null; }
}

/** Wait (briefly) for the browser to load its voice list. */
function loadVoices(timeoutMs = 1500): Promise<SpeechSynthesisVoice[]> {
  const synth = window.speechSynthesis;
  const now = synth.getVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((resolve) => {
    const done = () => { synth.removeEventListener('voiceschanged', done); resolve(synth.getVoices()); };
    synth.addEventListener('voiceschanged', done);
    setTimeout(done, timeoutMs);
  });
}

/**
 * Browser text-to-speech with work-arounds for common Chrome/Android bugs:
 * waits for voices to load, resumes a stuck engine, pauses briefly after
 * cancel(), keeps utterances referenced (otherwise they can be garbage
 * collected and go silent) and reports an error instead of failing silently.
 */
export class WebSpeechSynth implements SpeechSynth {
  private alive: SpeechSynthesisUtterance[] = [];
  private run = 0;
  private unlocked = false;

  /**
   * iPhone only lets the page speak after it has spoken once inside a tap.
   * Speaks a silent utterance; must be called synchronously from a tap.
   */
  unlock() {
    if (this.unlocked || !this.supported) return;
    this.unlocked = true;
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      window.speechSynthesis.speak(u);
    } catch { /* ignore */ }
  }

  get supported() { return typeof window !== 'undefined' && 'speechSynthesis' in window; }

  /** Finds a voice for any of the candidate locales, in order of preference. */
  pickVoice(voices: SpeechSynthesisVoice[], locales: string[]): SpeechSynthesisVoice | undefined {
    for (const loc of locales) {
      const norm = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase();
      const exact = voices.filter((v) => norm(v) === loc.toLowerCase());
      const base = voices.filter((v) => norm(v).startsWith(loc.split('-')[0].toLowerCase() + '-') || norm(v) === loc.split('-')[0].toLowerCase());
      const pool = exact.length ? exact : base;
      // Prefer natural/online voices (e.g. "Google हिन्दी") over robotic local ones.
      const best = pool.find((v) => /google|natural|online|neural/i.test(v.name)) ?? pool[0];
      if (best) return best;
    }
    return undefined;
  }

  hasVoice(locale: string) {
    if (!this.supported) return false;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return true; // not loaded yet — assume yes
    return !!this.pickVoice(voices, [locale]);
  }

  speak(text: string, o: SpeakOptions & { fallbackLocales?: string[] }) {
    if (!this.supported) { o.onError?.('not-supported'); return; }
    const synth = window.speechSynthesis;
    const run = ++this.run;
    synth.cancel();
    this.alive = [];

    void loadVoices().then((voices) => {
      if (run !== this.run) return;
      const locales = [o.locale, ...(o.fallbackLocales ?? [])];
      const voice = this.pickVoice(voices, locales);
      if (voices.length && !voice) { o.onError?.('no-voice'); return; }

      // Short sentences: some engines stop after ~15 seconds of continuous speech.
      const parts = (text.match(/[^.!?।۔\n]+[.!?।۔]?/g) ?? [text]).map((s) => s.trim()).filter(Boolean);
      let started = false;
      parts.forEach((part, i) => {
        const u = new SpeechSynthesisUtterance(part);
        u.lang = voice?.lang ?? o.locale;
        if (voice) u.voice = voice;
        u.rate = o.rate ?? 0.95;
        u.onstart = () => { if (!started && run === this.run) { started = true; o.onStart?.(); } };
        u.onerror = (e) => {
          if (run !== this.run || e.error === 'interrupted' || e.error === 'canceled') return;
          this.run++;
          synth.cancel();
          o.onError?.('failed');
        };
        if (i === parts.length - 1) u.onend = () => { if (run === this.run) o.onEnd?.(); };
        this.alive.push(u);
      });
      // Chrome needs a moment after cancel(), and a resume() if the engine got stuck paused.
      setTimeout(() => {
        if (run !== this.run) return;
        synth.resume();
        this.alive.forEach((u) => synth.speak(u));
        // If nothing starts within 4 seconds, the engine is silent: report it.
        setTimeout(() => {
          if (run === this.run && !started && !synth.speaking) { this.run++; o.onError?.('failed'); }
        }, 4000);
      }, 80);
    });
  }

  stop() {
    this.run++;
    this.alive = [];
    if (this.supported) window.speechSynthesis.cancel();
  }
}
