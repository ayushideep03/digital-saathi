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

export class WebSpeechSynth implements SpeechSynth {
  get supported() { return typeof window !== 'undefined' && 'speechSynthesis' in window; }

  private voiceFor(locale: string): SpeechSynthesisVoice | undefined {
    if (!this.supported) return undefined;
    const voices = window.speechSynthesis.getVoices();
    const base = locale.split('-')[0];
    return voices.find((v) => v.lang.replace('_', '-') === locale) ?? voices.find((v) => v.lang.toLowerCase().startsWith(base));
  }

  hasVoice(locale: string) {
    if (!this.supported) return false;
    // Voices load asynchronously; if the list is empty we cannot know yet, so assume yes.
    if (window.speechSynthesis.getVoices().length === 0) return true;
    return !!this.voiceFor(locale);
  }

  speak(text: string, o: SpeakOptions) {
    if (!this.supported) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    // Long text is split into sentences: some engines stop after ~15 seconds.
    const parts = text.match(/[^.!?।\n]+[.!?।]?/g)?.map((s) => s.trim()).filter(Boolean) ?? [text];
    const voice = this.voiceFor(o.locale);
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part);
      u.lang = o.locale;
      if (voice) u.voice = voice;
      u.rate = o.rate ?? 0.95;
      if (i === 0) u.onstart = () => o.onStart?.();
      if (i === parts.length - 1) {
        u.onend = () => o.onEnd?.();
        u.onerror = () => o.onEnd?.();
      }
      synth.speak(u);
    });
  }

  stop() { if (this.supported) window.speechSynthesis.cancel(); }
}
