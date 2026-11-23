/**
 * Read-aloud player shared by the whole app.
 *
 * 1. Natural voice from the server (/api/tts → ElevenLabs, then Gemini).
 * 2. Otherwise, or if that fails (no key, quota used up, offline), the
 *    browser's built-in voice.
 * Only one thing plays at a time; components subscribe to its state.
 *
 * Phones (iPhone especially) only allow sound that is started inside a tap,
 * but the natural voice arrives a few seconds later. So:
 *  - audio is played through Web Audio, whose AudioContext is created and
 *    resumed inside the tap (`unlock()`); once running, later playback works;
 *  - on iPhone the audio session is set to "playback", so sound comes from the
 *    loudspeaker (not the earpiece after using the mic) and ignores silent mode;
 *  - the device voice is also unlocked inside the tap;
 *  - an <audio> element is kept as a fallback for browsers without Web Audio.
 */
import type { Lang } from '@/types/content';
import { speechLocale } from '@/services/translation';
import { WebSpeechSynth } from './webSpeech';
import type { SpeakErrorCode } from './types';

export type PlayerStatus = 'idle' | 'loading' | 'playing';
export interface PlayerState {
  id: string | null;
  status: PlayerStatus;
  /** `why` is a short technical reason, shown small to help fix problems. */
  error: { id: string; code: SpeakErrorCode; why?: string } | null;
  /** 'cloud' = natural server voice, 'device' = browser voice. */
  engine: 'cloud' | 'device' | null;
  /** Id of the last reading that played to its end (not stopped by the user). */
  finishedId?: string | null;
}

/** Extra locales to try in the browser when the first has no voice. */
const FALLBACK_LOCALES: Record<Lang, string[]> = {
  en: ['en-GB', 'en-US', 'en'],
  hi: ['hi'],
  hinglish: ['hi', 'en-IN', 'en-GB', 'en-US'], // Hinglish is Latin script: an English voice can read it
  ur: ['ur-PK', 'ur'],
  gbm: ['hi'], // Garhwali is read with a Hindi voice
};

type Outcome = 'ended' | 'error' | 'blocked';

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

/** iPhone (Safari 17+): play through the loudspeaker and ignore the silent switch. */
function setPlaybackSession() {
  try {
    const s = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (s && s.type !== 'playback') s.type = 'playback';
  } catch { /* ignore */ }
}

/** Resolves when the promise settles, or after `ms` — whichever comes first. */
function within<T>(p: Promise<T>, ms: number): Promise<T | undefined> {
  return Promise.race([p, new Promise<undefined>((r) => setTimeout(() => r(undefined), ms))]);
}

interface Clip { data: ArrayBuffer; type: string; url?: string }

const CLOUD_OFF_KEY = 'ds.voice.cloudOff';
function readCloudOff(): number {
  try { return Number(localStorage.getItem(CLOUD_OFF_KEY)) || 0; } catch { return 0; }
}
function saveCloudOff(until: number) {
  try { localStorage.setItem(CLOUD_OFF_KEY, String(until)); } catch { /* ignore */ }
}

/** Voice choices sent to the server. `geminiOnly`: skip ElevenLabs (Gemini voice samples). */
export interface VoiceChoice { eleven?: string; gemini?: string; geminiOnly?: boolean }

const CACHE_BYTES = 20 * 1024 * 1024;

class SpeechPlayer {
  state: PlayerState = { id: null, status: 'idle', error: null, engine: null };
  private listeners = new Set<(s: PlayerState) => void>();
  private web = new WebSpeechSynth();
  private ctx: AudioContext | null = null;
  private source: AudioBufferSourceNode | null = null;
  /** Settles the Web Audio clip promise (called by stop()). */
  private settleSource: (() => void) | null = null;
  /** Bytes held by the clip cache (kept under CACHE_BYTES). */
  private cacheBytes = 0;
  private audio: HTMLAudioElement | null = null;
  private audioUnlocked = false;
  /** True while a clip plays through the <audio> fallback. */
  private mediaActive = false;
  private silent = '';
  private cache = new Map<string, Clip>();
  /**
   * Time until which the server voice is skipped (not configured, quota or rate
   * limit). Saved, so after a refresh taps go straight to the phone's voice —
   * which works on iPhone only when it starts inside the tap.
   */
  private cloudOffUntil = readCloudOff();
  private lastCloudError = '';
  private token = 0;

  constructor() {
    if (typeof window === 'undefined') return;
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.audio.setAttribute('playsinline', '');
    this.silent = silentWav();
    // Also unlock on taps anywhere, so automatic read-aloud works later — but
    // never while something is playing: on iPhone, touching the audio system
    // mid-playback cuts off the current speech (a scroll or stray tap stopped it).
    // Once everything is unlocked the listener removes itself.
    const unlock = () => {
      if (this.state.status !== 'idle') { this.keepPlaying(); return; }
      this.unlock();
      if (this.audioUnlocked && this.ctx?.state === 'running') {
        window.removeEventListener('pointerdown', unlock, { capture: true });
        window.removeEventListener('keydown', unlock, { capture: true });
      }
    };
    window.addEventListener('pointerdown', unlock, { capture: true });
    window.addEventListener('keydown', unlock, { capture: true });
    // A scroll ends with touchend: use it to resume anything iPhone paused.
    window.addEventListener('touchend', () => { if (this.state.status !== 'idle') this.keepPlaying(); }, { capture: true, passive: true });
  }

  get supported() { return typeof window !== 'undefined' && (!!this.audio || this.web.supported); }

  subscribe(cb: (s: PlayerState) => void) { this.listeners.add(cb); return () => { this.listeners.delete(cb); }; }
  private set(patch: Partial<PlayerState>) { this.state = { ...this.state, ...patch }; this.listeners.forEach((l) => l(this.state)); }

  /**
   * Called on taps/scrolls during playback: resumes audio that iPhone
   * suspended, without restarting or interrupting anything.
   */
  private keepPlaying() {
    if (this.state.engine === 'cloud' && this.ctx && this.ctx.state !== 'running') void this.ctx.resume().catch(() => {});
    if (this.state.engine === 'cloud' && this.audio && this.audio.paused && this.audio.src && !this.audio.ended && this.mediaActive) void this.audio.play().catch(() => {});
    if (this.state.engine === 'device' && window.speechSynthesis?.paused) window.speechSynthesis.resume();
  }

  /** Must run synchronously inside a tap/click. Cheap; safe to call on every tap. */
  unlock() {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AC) {
      try {
        if (!this.ctx) this.ctx = new AC();
        if (this.ctx.state !== 'running' && !(this.state.status !== 'idle' && this.state.engine === 'device')) {
          void this.ctx.resume().catch(() => {});
          // A tiny silent buffer started inside the tap is what unlocks older iPhones.
          const b = this.ctx.createBuffer(1, 1, 22050);
          const s = this.ctx.createBufferSource();
          s.buffer = b;
          s.connect(this.ctx.destination);
          s.start(0);
        }
      } catch { /* ignore: fall back to <audio> */ }
    }
    if (this.audio && !this.audioUnlocked && this.state.status === 'idle') {
      this.audioUnlocked = true;
      this.audio.src = this.silent;
      const p = this.audio.play();
      // AbortError just means real audio replaced the silent clip; only a refusal means still locked.
      p?.catch((e: unknown) => { if ((e as { name?: string })?.name === 'NotAllowedError') this.audioUnlocked = false; });
    }
    this.web.unlock();
  }

  /** True if this device can read the language aloud (server voice, or a browser voice). */
  canSpeak(lang: Lang): boolean {
    if (Date.now() > this.cloudOffUntil) return true;
    return this.web.supported && [speechLocale[lang], ...FALLBACK_LOCALES[lang]].some((l) => this.web.hasVoice(l));
  }

  /**
   * Splits text into chunks for the server voice. The first chunk is short
   * (≈ 90 characters, a few seconds of speech) so the voice starts quickly;
   * the rest are up to ~450 characters (fewer requests: free voice plans
   * allow only a few clips a day) and are fetched while it plays.
   * Long sentences are split at commas or spaces, never mid-word.
   */
  private chunks(text: string): string[] {
    const sentences = (text.match(/[^.!?।۔\n]+[.!?।۔]?/g) ?? [text]).map((x) => x.trim()).filter(Boolean);
    const out: string[] = [];
    let cur = '';
    const limit = () => (out.length === 0 ? 90 : 450);
    const push = (piece: string) => {
      if (cur && (cur + ' ' + piece).length > limit()) { out.push(cur); cur = ''; }
      cur = cur ? `${cur} ${piece}` : piece;
    };
    for (const sen of sentences) {
      if (sen.length <= limit()) { push(sen); continue; }
      // Too long: break into comma-separated parts, then words.
      for (const part of sen.split(/(?<=[,،;:])\s+/)) {
        if (part.length <= limit()) { push(part); continue; }
        for (const word of part.split(/\s+/)) push(word);
      }
    }
    if (cur) out.push(cur);
    return out.length ? out : [text];
  }

  /** Call from a tap handler (not after an await) so phones allow the sound. */
  async play(id: string, text: string, lang: Lang, slow: boolean, voice: VoiceChoice = {}) {
    this.stop();
    setPlaybackSession();
    this.unlock();
    const token = ++this.token;
    this.set({ id, status: 'loading', error: null, finishedId: null });

    if (Date.now() > this.cloudOffUntil && navigator.onLine) {
      const parts = this.chunks(text);
      // Request every part at once (answers are 1–3 parts), each with one retry,
      // so the steps are ready in the same voice by the time the intro ends.
      const clips = parts.map((p) => this.fetchCloudRetry(p, lang, slow, voice));
      for (let i = 0; i < parts.length; i++) {
        const clip = await clips[i];
        if (token !== this.token) return;
        if (!clip) {
          // Natural voice ran out part-way (daily limit): read the rest with the
          // device voice. This starts after a wait, so a phone may ask for one more tap.
          this.playDevice(token, id, parts.slice(i).join(' '), lang, slow, `cloud:${this.lastCloudError}`, true);
          return;
        }
        const [ok, why] = await this.playClip(clip, token);
        if (token !== this.token) return;
        if (ok !== 'ended') { this.playDevice(token, id, parts.slice(i).join(' '), lang, slow, why, true); return; }
      }
      if (token === this.token) this.set({ id: null, status: 'idle', finishedId: id });
      return;
    }
    // Known to be unavailable: use the device voice straight away (still inside the tap).
    this.playDevice(token, id, text, lang, slow, `cloud:${this.lastCloudError || 'off'}`);
  }

  /** Plays one clip to the end: Web Audio first, then the <audio> element. */
  private async playClip(clip: Clip, token: number): Promise<[Outcome, string]> {
    const ctx = this.ctx;
    if (ctx) {
      if (ctx.state !== 'running') await within(ctx.resume().catch(() => {}), 1500);
      if (token !== this.token) return ['ended', ''];
      if (ctx.state === 'running') {
        let buffer: AudioBuffer | null = null;
        try {
          // decodeAudioData detaches the buffer it is given, so pass a copy (the clip is cached).
          buffer = await ctx.decodeAudioData(clip.data.slice(0));
        } catch { /* fall through to <audio> */ }
        if (token !== this.token) return ['ended', ''];
        if (buffer) {
          const clipBuffer = buffer;
          return new Promise((resolve) => {
            const src = ctx.createBufferSource();
            src.buffer = clipBuffer;
            src.connect(ctx.destination);
            let settled = false;
            const settle = (r: [Outcome, string]) => {
              if (settled) return;
              settled = true;
              clearTimeout(watchdog);
              if (this.source === src) this.source = null;
              this.settleSource = null;
              resolve(r);
            };
            // stop() settles the clip too, so nothing waits forever.
            this.settleSource = () => settle(['ended', '']);
            // If the system suspends audio for good (call, screen lock), don't stay "playing" forever.
            const watchdog = setTimeout(() => settle(['error', 'stalled']), clipBuffer.duration * 1000 + 8000);
            src.onended = () => settle(['ended', '']);
            this.source = src;
            // If iPhone suspends audio mid-clip (scroll, notification), resume it.
            ctx.onstatechange = () => { if (this.source === src && ctx.state !== 'running' && ctx.state !== 'closed') void ctx.resume().catch(() => {}); };
            src.start(0);
            if (token === this.token) this.set({ status: 'playing', engine: 'cloud' });
          });
        }
      }
    }
    return this.playMedia(clip, token, ctx ? `webaudio-${ctx.state}` : 'no-webaudio');
  }

  /** Fallback: plays a clip with the shared <audio> element. */
  private playMedia(clip: Clip, token: number, why: string): Promise<[Outcome, string]> {
    const audio = this.audio;
    if (!audio) return Promise.resolve(['error', `${why}/no-audio`]);
    clip.url ??= URL.createObjectURL(new Blob([clip.data], { type: clip.type }));
    return new Promise((resolve) => {
      this.mediaActive = true;
      const done = (r: [Outcome, string]) => { this.mediaActive = false; resolve(r); };
      audio.onended = () => done(['ended', '']);
      audio.onerror = () => done(['error', `${why}/media-error`]);
      audio.src = clip.url!;
      audio.play().then(
        () => { if (token === this.token) this.set({ status: 'playing', engine: 'cloud' }); },
        (e: unknown) => done(['blocked', `${why}/media-${(e as { name?: string })?.name ?? 'blocked'}`]),
      );
    });
  }

  /** fetchCloud with one retry (another voice model may answer), unless the voice is known to be used up. */
  private async fetchCloudRetry(text: string, lang: Lang, slow: boolean, voice: VoiceChoice): Promise<Clip | null> {
    const first = await this.fetchCloud(text, lang, slow, voice);
    if (first || this.lastCloudError === 'quota' || this.lastCloudError === 'timeout' || this.cloudOffUntil === Infinity) return first;
    await new Promise((r) => setTimeout(r, 800));
    // Another part of the same reading may have learnt the voice is used up meanwhile.
    if (this.lastCloudError === 'quota') return null;
    return this.fetchCloud(text, lang, slow, voice);
  }

  private async fetchCloud(text: string, lang: Lang, slow: boolean, voice: VoiceChoice): Promise<Clip | null> {
    const key = `${voice.geminiOnly ? 'g' : ''}|${voice.eleven ?? ''}|${voice.gemini ?? ''}|${lang}|${slow ? 's' : 'n'}|${text}`;
    const hit = this.cache.get(key);
    if (hit) return hit;
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text, lang, slow, voice: voice.eleven, gvoice: voice.gemini, provider: voice.geminiOnly ? 'gemini' : undefined }),
        // Never leave the button on "Preparing audio…" for long.
        signal: AbortSignal.timeout(25_000),
      });
      if (!res.ok) this.lastCloudError = String(res.status);
      if (res.status === 401) {
        // The password session ended; reloadWhenLocked() (lib/relock) reloads the page.
        return null;
      }
      if (res.status === 501) { this.cloudOffUntil = Infinity; return null; }
      if (res.status >= 500 || res.status === 429) {
        // Out of daily allowance: skip for as long as the server says (max 6 h); otherwise 1 minute.
        const body = (await res.json().catch(() => ({}))) as { error?: string; retryAfter?: number | null };
        const secs = body.error === 'tts_quota' && body.retryAfter ? Math.min(body.retryAfter, 6 * 3600) : 60;
        this.lastCloudError = body.error === 'tts_quota' ? 'quota' : String(res.status);
        this.cloudOffUntil = Math.max(this.cloudOffUntil, Date.now() + secs * 1000);
        saveCloudOff(this.cloudOffUntil);
        return null;
      }
      const type = res.headers.get('content-type') ?? '';
      if (!res.ok || !type.includes('audio')) { this.lastCloudError ||= 'not-audio'; return null; }
      const clip: Clip = { data: await res.arrayBuffer(), type };
      // Keep the cache small on phones (clips are uncompressed WAV).
      while (this.cache.size && this.cacheBytes + clip.data.byteLength > CACHE_BYTES) {
        const [first] = this.cache.keys();
        const old = this.cache.get(first)!;
        if (old.url) URL.revokeObjectURL(old.url);
        this.cacheBytes -= old.data.byteLength;
        this.cache.delete(first);
      }
      this.cache.set(key, clip);
      this.cacheBytes += clip.data.byteLength;
      return clip;
    } catch (e) {
      const timedOut = (e as { name?: string })?.name === 'TimeoutError';
      this.lastCloudError = timedOut ? 'timeout' : 'network';
      if (timedOut) { this.cloudOffUntil = Math.max(this.cloudOffUntil, Date.now() + 60_000); }
      return null;
    }
  }

  /** `afterWait`: not started directly by the tap (phones may block it). */
  private playDevice(token: number, id: string, text: string, lang: Lang, slow: boolean, cloudWhy = '', afterWait = false) {
    if (!this.web.supported) { this.set({ id: null, status: 'idle', error: { id, code: 'not-supported', why: cloudWhy } }); return; }
    this.web.speak(text, {
      locale: speechLocale[lang],
      fallbackLocales: FALLBACK_LOCALES[lang],
      rate: slow ? 0.8 : 0.95,
      onStart: () => { if (token === this.token) this.set({ status: 'playing', engine: 'device' }); },
      onEnd: () => { if (token === this.token) this.set({ id: null, status: 'idle', finishedId: id }); },
      onError: (code) => {
        if (token !== this.token) return;
        const shown = code === 'failed' && afterWait ? 'tap-again' : code;
        this.set({ id: null, status: 'idle', error: { id, code: shown, why: [cloudWhy, `device:${code}`].filter(Boolean).join(' · ') } });
      },
    });
  }

  /** Plays a short sample from a URL (voice previews). Call from a tap. */
  async sample(id: string, url: string) {
    this.stop();
    setPlaybackSession();
    this.unlock();
    const token = ++this.token;
    this.set({ id, status: 'loading', error: null });
    let clip: Clip | null = null;
    try {
      const res = await fetch(url);
      if (res.ok) clip = { data: await res.arrayBuffer(), type: res.headers.get('content-type') ?? 'audio/mpeg' };
    } catch { /* handled below */ }
    if (token !== this.token) return;
    const [ok, why] = clip ? await this.playClip(clip, token) : (['error', 'sample-fetch'] as [Outcome, string]);
    if (token !== this.token) return;
    this.set({ id: null, status: 'idle', error: ok === 'ended' ? null : { id, code: 'failed', why } });
  }

  stop() {
    this.token++;
    if (this.source) { try { this.source.onended = null; this.source.stop(); } catch { /* already stopped */ } this.source = null; }
    this.settleSource?.();
    this.mediaActive = false;
    if (this.audio) { this.audio.pause(); this.audio.onended = null; this.audio.onerror = null; }
    this.web.stop();
    if (this.state.status !== 'idle') this.set({ id: null, status: 'idle' });
  }
}

export const player = new SpeechPlayer();
