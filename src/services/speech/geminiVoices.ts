/**
 * Gemini voices offered in Settings (shared by the app and the server).
 * `style` is Google's own one-word description of each voice.
 */
export type VoiceGender = 'female' | 'male';
export interface GeminiVoice { id: string; gender: VoiceGender; style: 'warm' | 'soft' | 'gentle' | 'youthful' | 'breezy' | 'friendly' | 'informative' | 'knowledgeable' }

export const GEMINI_VOICES: GeminiVoice[] = [
  { id: 'Sulafat', gender: 'female', style: 'warm' },
  { id: 'Achernar', gender: 'female', style: 'soft' },
  { id: 'Vindemiatrix', gender: 'female', style: 'gentle' },
  { id: 'Leda', gender: 'female', style: 'youthful' },
  { id: 'Aoede', gender: 'female', style: 'breezy' },
  { id: 'Achird', gender: 'male', style: 'friendly' },
  { id: 'Charon', gender: 'male', style: 'informative' },
  { id: 'Sadaltager', gender: 'male', style: 'knowledgeable' },
];

/** Default: a warm female voice. */
export const DEFAULT_GEMINI_VOICE = 'Sulafat';

/** Default ElevenLabs voice for each gender (both checked by ElevenLabs with Hindi). */
export const DEFAULT_ELEVEN_VOICE: Record<VoiceGender, string> = { female: 'EXAVITQu4vr4xnSDxMaL', male: 'JBFqnCBsd6RMkjVDRZzb' };

export function isGeminiVoice(v: unknown): v is string {
  return typeof v === 'string' && GEMINI_VOICES.some((x) => x.id === v);
}

export function geminiVoiceGender(id: string | undefined): VoiceGender {
  return GEMINI_VOICES.find((v) => v.id === id)?.gender ?? 'female';
}
