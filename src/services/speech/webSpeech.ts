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
  /** Sessions cancelled by the user: whatever they heard is thrown away. */
  private cancelled = new WeakSet<SRInstance>();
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
    // Full transcript so far. iPhone Safari often never marks results as final
    // and may not stop by itself, so we keep the latest text, stop after a
    // short pause in speech, and use whatever was heard when it ends.
    let heard = '';
    let failed = false;
    let silence: ReturnType<typeof setTimeout> | undefined;
    const cap = setTimeout(() => { try { rec.stop(); } catch { /* ignore */ } }, 20_000);
    const clear = () => { clearTimeout(silence); clearTimeout(cap); };
    rec.onstart = () => h.onStart?.();
    rec.onresult = (e) => {
      let text = '';
      for (let i = 0; i < e.results.length; i++) text += e.results[i][0]?.transcript ?? '';
      text = text.replace(/\s+/g, ' ').trim();
      if (text) { heard = text; h.onInterim?.(text); }
      clearTimeout(silence);
      const allFinal = e.results.length > 0 && e.results[e.results.length - 1].isFinal;
      // Stop after ~1.6 s of silence (or at once if the browser says it's final).
      silence = setTimeout(() => { try { rec.stop(); } catch { /* ignore */ } }, allFinal ? 0 : 1600);
    };
    rec.onerror = (e) => {
      const code = mapError(e.error);
      // "no-speech"/"aborted" after we already heard words is not a failure.
      if (heard && (code === 'no-speech' || code === 'aborted' || code === 'generic')) return;
      failed = true;
      clear();
      if (code !== 'aborted') h.onError(code);
    };
    rec.onend = () => {
      clear();
      if (this.rec === rec) this.rec = null;
      if (!failed && !this.cancelled.has(rec)) {
        if (heard) h.onResult(heard);
        else h.onError('no-speech');
      }
      h.onEnd?.();
    };
    this.rec = rec;
    try {
      rec.start();
    } catch {
      clear();
      h.onError('generic');
    }
  }
  stop() { this.rec?.stop(); }
  abort() {
    if (this.rec) { this.cancelled.add(this.rec); this.rec.abort(); }
    this.rec = null;
  }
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
    const wasBusy = synth.speaking || synth.pending;
    synth.cancel();
    this.alive = [];

    const go = (voices: SpeechSynthesisVoice[]) => {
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
      const speakAll = () => {
        if (run !== this.run) return;
        synth.resume();
        this.alive.forEach((u) => synth.speak(u));
        // If nothing starts within 5 seconds, the engine is silent: report it.
        setTimeout(() => {
          if (run !== this.run || started) return;
          if (synth.speaking) { started = true; o.onStart?.(); return; } // some phones skip onstart
          this.run++;
          o.onError?.('failed');
        }, 5000);
      };
      // Chrome needs a moment after cancelling speech in progress. Otherwise speak
      // at once — on iPhone that keeps it inside the tap, which it requires.
      if (wasBusy) setTimeout(speakAll, 80); else speakAll();
    };

    const now = synth.getVoices();
    if (now.length) go(now); else void loadVoices().then(go);
  }

  stop() {
    this.run++;
    this.alive = [];
    if (this.supported) window.speechSynthesis.cancel();
  }
}
