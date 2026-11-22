/**
 * Central translation registry.
 * To add a language (e.g. Urdu, Garhwali, Punjabi) after validation with native speakers:
 *  1. add a locale file in src/locales implementing `Messages`,
 *  2. add its code to `Lang` in src/types/content.ts and to LANGS below,
 *  3. add translations to lesson and safety content (L10n objects).
 */
import en, { type Messages } from '@/locales/en';
import hi from '@/locales/hi';
import hinglish from '@/locales/hinglish';
import type { Lang } from '@/types/content';

export const LANGS: Lang[] = ['en', 'hi', 'hinglish'];

export const messages: Record<Lang, Messages> = { en, hi, hinglish };

/** BCP-47 tags used for speech recognition and speech synthesis. */
export const speechLocale: Record<Lang, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  hinglish: 'hi-IN',
};
