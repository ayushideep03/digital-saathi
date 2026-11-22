/**
 * Read-aloud player shared by the whole app.
 *
 * 1. Natural voice from the server (/api/tts → ElevenLabs, then Gemini).
 * 2. Otherwise, or if that fails (no key, quota used up, offline), the
 *    browser's built-in voice.
 * Only one thing plays at a time; components subscribe to its state.
 *
 * iPhone/iPad (and some Android browsers) only allow sound that starts inside
 * a tap. The audio arrives a few seconds after the tap, so play() first
 * "unlocks" both the shared audio element and the device voice synchronously,
 * while still inside the tap; later playback on them is then allowed.
 */
import type { Lang } from '@/types/content';
import { speechLocale } from '@/services/translation';
import { WebSpeechSynth } from './webSpeech';
import type { SpeakErrorCode } from './types';

export type PlayerStatus = 'idle' | 'loading' | 'playing';
export interface PlayerState {
  id: string | null;
  status: PlayerStatus;
  error: { id: string; code: SpeakErrorCode } | null;
  /** 'cloud' = natural server voice, 'device' = browser voice. */
  engine: 'cloud' | 'device' | null;
}

/** Extra locales to try in the browser when the first has no voice. */
const FALLBACK_LOCALES: Record<Lang, string[]> = {
  en: ['en-GB', 'en-US', 'en'],
  hi: ['hi'],
  hinglish: ['hi', 'en-IN', 'en-GB', 'en-US'], // Hinglish is Latin script: an English voice can read it
  ur: ['ur-PK', 'ur'],
  gbm: ['hi'], // Garhwali is read with a Hindi voice
};

/** 0.1 s of real silence (8 kHz, 8-bit mono). An empty WAV does not count as playback on iPhone. */
function silentWav(): string {
  const n = 800;
  const bytes = new Uint8Array(44 + n);
  const v = new DataView(bytes.buffer);
  const str = (o: number, t: string) => { for (let i = 0; i < t.length; i++) bytes[o + i] = t.charCodeAt(i); };
  str(0, 'RIFF'); v.setUint32(4, 36 + n, true); str(8, 'WAVE'); str(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
  str(36, 'data'); v.setUint32(40, n, true);
  bytes.fill(128, 44);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return `data:audio/wav;base64,${btoa(bin)}`;
}

class SpeechPlayer {
  state: PlayerState = { id: null, status: 'idle', error: null, engine: null };
  private listeners = new Set<(s: PlayerState) => void>();
  private web = new WebSpeechSynth();
  private audio: HTMLAudioElement | null = null;
  private cache = new Map<string, string>();
  /** Time until which the server voice is skipped (not configured, quota or rate limit). */
  private cloudOffUntil = 0;
  private token = 0;
  private audioUnlocked = false;
  private silent = '';

  constructor() {
    if (typeof window === 'undefined') return;
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.audio.setAttribute('playsinline', '');
    this.silent = silentWav();
    // Also unlock on the very first tap anywhere, so automatic read-aloud works later.
    const unlock = () => this.unlock();
    window.addEventListener('pointerdown', unlock, { once: true, capture: true });
    window.addEventListener('keydown', unlock, { once: true, capture: true });
  }

  /** Must run synchronously inside a tap/click. Safe to call many times. */
  unlock() {
    if (this.audio && !this.audioUnlocked && this.state.status === 'idle') {
      this.audioUnlocked = true;
      this.audio.src = this.silent;
      const p = this.audio.play();
      // AbortError just means real audio replaced the silent clip; only a refusal means still locked.
      p?.catch((e: unknown) => { if ((e as { name?: string })?.name === 'NotAllowedError') this.audioUnlocked = false; });
    }
    this.web.unlock();
  }

  get supported() { return !!this.audio || this.web.supported; }

  subscribe(cb: (s: PlayerState) => void) { this.listeners.add(cb); return () => { this.listeners.delete(cb); }; }
  private set(patch: Partial<PlayerState>) { this.state = { ...this.state, ...patch }; this.listeners.forEach((l) => l(this.state)); }

  /** True if this device can read the language aloud (server voice, or a browser voice). */
  canSpeak(lang: Lang): boolean {
    if (Date.now() > this.cloudOffUntil) return true;
    return this.web.supported && [speechLocale[lang], ...FALLBACK_LOCALES[lang]].some((l) => this.web.hasVoice(l));
  }

  /**
   * Splits text into chunks of whole sentences, each at most ~350 characters.
   * The first chunk is kept short so the voice starts quickly.
   */
  private chunks(text: string): string[] {
    const sentences = (text.match(/[^.!?।۔\n]+[.!?।۔]?/g) ?? [text]).map((x) => x.trim()).filter(Boolean);
    const out: string[] = [];
    let cur = '';
    for (const sen of sentences) {
      const max = out.length === 0 ? 180 : 350;
      const piece = sen.length > 350 ? sen.slice(0, 350) : sen;
      if (cur && (cur + ' ' + piece).length > max) { out.push(cur); cur = piece; } else cur = cur ? `${cur} ${piece}` : piece;
    }
    if (cur) out.push(cur);
    return out;
  }

  /** Call from a tap handler (not after an await) so phones allow the sound. */
  async play(id: string, text: string, lang: Lang, slow: boolean, voice?: string) {
    this.stop();
    this.unlock();
    const token = ++this.token;
    this.set({ id, status: 'loading', error: null });

    if (Date.now() > this.cloudOffUntil && navigator.onLine && this.audio) {
      const parts = this.chunks(text);
      let next = this.fetchCloud(parts[0], lang, slow, voice);
      for (let i = 0; i < parts.length; i++) {
        const url = await next;
        if (token !== this.token) return;
        if (!url) {
          // Server voice unavailable: read the rest with the device voice.
          this.playDevice(token, id, parts.slice(i).join(' '), lang, slow);
          return;
        }
        if (i + 1 < parts.length) next = this.fetchCloud(parts[i + 1], lang, slow, voice); // prefetch while this plays
        const ok = await this.playUrl(url, token);
        if (token !== this.token) return;
        if (ok === 'blocked') { this.playDevice(token, id, parts.slice(i).join(' '), lang, slow); return; }
        if (i === 0) this.set({ status: 'playing', engine: 'cloud' });
        if (ok === 'error') { this.playDevice(token, id, parts.slice(i).join(' '), lang, slow); return; }
      }
      if (token === this.token) this.set({ id: null, status: 'idle' });
      return;
    }
    this.playDevice(token, id, text, lang, slow);
  }

  /** Plays one audio URL to the end. */
  private playUrl(url: string, token: number): Promise<'ended' | 'error' | 'blocked'> {
    const audio = this.audio!;
    return new Promise((resolve) => {
      audio.onended = () => resolve('ended');
      audio.onerror = () => resolve('error');
      audio.src = url;
      audio.play().then(
        () => { if (token === this.token && this.state.status === 'loading') this.set({ status: 'playing', engine: 'cloud' }); },
        () => resolve('blocked'),
      );
    });
  }

  private async fetchCloud(text: string, lang: Lang, slow: boolean, voice?: string): Promise<string | null> {
    const key = `${voice ?? ''}|${lang}|${slow ? 's' : 'n'}|${text}`;
    const hit = this.cache.get(key);
    if (hit) return hit;
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text, lang, slow, voice }),
      });
      if (res.status === 501 || res.status === 401) { this.cloudOffUntil = Infinity; return null; }
      if (res.status === 503 || res.status === 429) { this.cloudOffUntil = Date.now() + 2 * 60_000; return null; }
      if (!res.ok || !(res.headers.get('content-type') ?? '').includes('audio')) return null;
      const url = URL.createObjectURL(await res.blob());
      if (this.cache.size > 60) {
        const [first] = this.cache.keys();
        URL.revokeObjectURL(this.cache.get(first)!);
        this.cache.delete(first);
      }
      this.cache.set(key, url);
      return url;
    } catch {
      return null;
    }
  }

  private playDevice(token: number, id: string, text: string, lang: Lang, slow: boolean) {
    if (!this.web.supported) { this.set({ id: null, status: 'idle', error: { id, code: 'not-supported' } }); return; }
    this.web.speak(text, {
      locale: speechLocale[lang],
      fallbackLocales: FALLBACK_LOCALES[lang],
      rate: slow ? 0.8 : 0.95,
      onStart: () => { if (token === this.token) this.set({ status: 'playing', engine: 'device' }); },
      onEnd: () => { if (token === this.token) this.set({ id: null, status: 'idle' }); },
      onError: (code) => { if (token === this.token) this.set({ id: null, status: 'idle', error: { id, code } }); },
    } as Parameters<WebSpeechSynth['speak']>[1]);
  }

  /** Plays a short sample from a URL (voice previews). Call from a tap. */
  async sample(id: string, url: string) {
    this.stop();
    this.unlock();
    const token = ++this.token;
    this.set({ id, status: 'loading', error: null });
    const ok = await this.playUrl(url, token);
    if (token !== this.token) return;
    this.set({ id: null, status: 'idle', error: ok === 'ended' ? null : { id, code: 'failed' } });
  }

  stop() {
    this.token++;
    if (this.audio) { this.audio.pause(); this.audio.onended = null; this.audio.onerror = null; }
    this.web.stop();
    if (this.state.status !== 'idle') this.set({ id: null, status: 'idle' });
  }
}

export const player = new SpeechPlayer();
