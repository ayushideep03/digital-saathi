/**
 * ElevenLabs voice list and credit status, for the voice picker in Settings.
 * The API key stays on the server; previews are proxied so the browser only
 * ever talks to this site.
 */
import { defaultVoiceId, elevenPaused } from './tts.js';

export interface VoiceInfo {
  id: string;
  name: string;
  /** Short description from ElevenLabs, e.g. "Mature, Reassuring". */
  desc: string;
  gender: string;
  age: string;
  accent: string;
  /** ElevenLabs lists Hindi among the languages this voice was checked with. */
  hindi: boolean;
  hasPreview: boolean;
}

interface RawVoice {
  voice_id: string;
  name: string;
  category?: string;
  labels?: Record<string, string>;
  preview_url?: string | null;
  verified_languages?: { language?: string }[];
}

let cache: { at: number; voices: RawVoice[] } | null = null;

async function rawVoices(): Promise<RawVoice[]> {
  if (cache && Date.now() - cache.at < 60 * 60_000) return cache.voices;
  const res = await fetch('https://api.elevenlabs.io/v2/voices?page_size=100', {
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY! },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`ElevenLabs voices HTTP ${res.status}`);
  const data = (await res.json()) as { voices?: RawVoice[] };
  cache = { at: Date.now(), voices: data.voices ?? [] };
  return cache.voices;
}

export function voicesConfigured(): boolean { return !!process.env.ELEVENLABS_API_KEY; }

export async function listVoices(): Promise<VoiceInfo[]> {
  const voices = await rawVoices();
  return voices.map((v) => {
    const [name, ...rest] = v.name.split(' - ');
    return {
      id: v.voice_id,
      name: name.trim(),
      desc: rest.join(' - ').trim(),
      gender: v.labels?.gender ?? '',
      age: (v.labels?.age ?? '').replace('_', ' '),
      accent: v.labels?.accent ?? '',
      hindi: (v.verified_languages ?? []).some((l) => l.language === 'hi'),
      hasPreview: !!v.preview_url,
    };
  });
}

/** Fetches a voice's free sample clip (does not use credits). Only URLs from ElevenLabs' own list are fetched. */
export async function previewAudio(id: string): Promise<{ audio: ArrayBuffer; type: string } | null> {
  const url = (await rawVoices()).find((v) => v.voice_id === id)?.preview_url;
  if (!url) return null;
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) return null;
  return { audio: await res.arrayBuffer(), type: res.headers.get('content-type') || 'audio/mpeg' };
}

/** Remaining monthly credits. Null if the key cannot read them. */
export async function creditStatus(): Promise<{ left: number; resetAt: number | null } | null> {
  try {
    const res = await fetch('https://api.elevenlabs.io/v1/user/subscription', {
      headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY! },
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return elevenPaused() ? { left: 0, resetAt: null } : null;
    const d = (await res.json()) as { character_count?: number; character_limit?: number; next_character_count_reset_unix?: number };
    return {
      left: Math.max(0, (d.character_limit ?? 0) - (d.character_count ?? 0)),
      resetAt: d.next_character_count_reset_unix ? d.next_character_count_reset_unix * 1000 : null,
    };
  } catch {
    return null;
  }
}

export { defaultVoiceId };
