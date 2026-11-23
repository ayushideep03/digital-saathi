import type { RecognitionErrorCode, RecognitionHandlers, SpeakErrorCode, SpeakOptions, SpeechRecognizer, SpeechSynth } from './types';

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
      // A cancelled (replaced) session must not touch the new session's state.
      if (this.cancelled.has(rec)) return;
      if (!failed) {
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
  /** Keeps the current utterance referenced (otherwise it can be garbage collected and go silent). */
  alive: SpeechSynthesisUtterance[] = [];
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

      // One sentence at a time (some engines stop after ~15 s of continuous
      // speech), so an interrupted sentence can be resumed exactly where it was.
      const parts = (text.match(/[^.!?।۔\n]+[.!?।۔]?/g) ?? [text]).map((s) => s.trim()).filter(Boolean);
      let started = false;
      let index = 0;
      let retries = 0;
      let lastEvent = Date.now();

      const finish = (err?: SpeakErrorCode) => {
        if (run !== this.run) return;
        this.run++;
        clearInterval(beat);
        if (err) o.onError?.(err); else o.onEnd?.();
      };
      const speakPart = () => {
        if (run !== this.run) return;
        if (index >= parts.length) { finish(); return; }
        const u = new SpeechSynthesisUtterance(parts[index]);
        u.lang = voice?.lang ?? o.locale;
        if (voice) u.voice = voice;
        u.rate = o.rate ?? 0.95;
        const myIndex = index;
        u.onstart = () => {
          lastEvent = Date.now();
          if (!started && run === this.run) { started = true; o.onStart?.(); }
        };
        u.onend = () => {
          if (run !== this.run || myIndex !== index) return;
          lastEvent = Date.now();
          index++;
          retries = 0;
          speakPart();
        };
        u.onerror = (e) => {
          if (run !== this.run || myIndex !== index) return;
          // iPhone can interrupt speech when the page is scrolled or touched;
          // say the same sentence again instead of stopping.
          if ((e.error === 'interrupted' || e.error === 'canceled') && retries < 3) {
            retries++;
            setTimeout(speakPart, 250);
            return;
          }
          synth.cancel();
          finish('failed');
        };
        this.alive = [u];
        synth.resume();
        synth.speak(u);
      };

      // Watchdog: resume a paused engine; repeat a sentence that silently died;
      // report failure if nothing ever starts.
      const beat = setInterval(() => {
        if (run !== this.run) { clearInterval(beat); return; }
        if (synth.paused) { synth.resume(); return; }
        const idle = !synth.speaking && !synth.pending;
        if (!started && Date.now() - lastEvent > 5000) {
          if (synth.speaking) { started = true; o.onStart?.(); return; } // some phones skip onstart
          finish('failed');
          return;
        }
        if (started && idle && Date.now() - lastEvent > 1500) {
          if (retries >= 3) { finish('failed'); return; }
          retries++;
          lastEvent = Date.now();
          speakPart();
        }
      }, 1000);

      // Chrome needs a moment after cancelling speech in progress. Otherwise speak
      // at once — on iPhone that keeps it inside the tap, which it requires.
      if (wasBusy) setTimeout(speakPart, 80); else speakPart();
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
