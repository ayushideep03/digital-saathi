/**
 * Central translation registry.
 * To add another language (e.g. Punjabi):
 *  1. add a locale file in src/locales implementing `Messages`,
 *  2. add its code to `Lang` in src/types/content.ts and the tables below,
 *  3. add translations to lesson and safety content (L10n objects) — the
 *     compiler lists every missing string.
 */
import en, { type Messages } from '@/locales/en';
import hi from '@/locales/hi';
import hinglish from '@/locales/hinglish';
import ur from '@/locales/ur';
import gbm from '@/locales/gbm';
import type { Lang } from '@/types/content';

export const LANGS: Lang[] = ['en', 'hi', 'hinglish', 'ur', 'gbm'];

export const messages: Record<Lang, Messages> = { en, hi, hinglish, ur, gbm };

/** BCP-47 tag for the `lang` attribute (fonts, screen readers, hyphenation). */
export const langTag: Record<Lang, string> = { en: 'en-IN', hi: 'hi', hinglish: 'hi-Latn', ur: 'ur', gbm: 'gbm' };

/** Writing direction. Urdu is right-to-left. */
export const langDir: Record<Lang, 'ltr' | 'rtl'> = { en: 'ltr', hi: 'ltr', hinglish: 'ltr', ur: 'rtl', gbm: 'ltr' };

/** Script, used to pick fonts and line height. */
export const langScript: Record<Lang, 'latin' | 'deva' | 'arab'> = { en: 'latin', hi: 'deva', hinglish: 'latin', ur: 'arab', gbm: 'deva' };

/**
 * Locales for speech recognition and speech synthesis. Browsers have no
 * Garhwali engine, so Garhwali uses Hindi (closest widely supported language).
 */
export const speechLocale: Record<Lang, string> = { en: 'en-IN', hi: 'hi-IN', hinglish: 'hi-IN', ur: 'ur-IN', gbm: 'hi-IN' };

/** Locale used for dates and numbers. */
export const dateLocale: Record<Lang, string> = { en: 'en-IN', hi: 'hi-IN', hinglish: 'en-IN', ur: 'ur-IN', gbm: 'hi-IN' };

/** Props for an element whose text is in a specific language. */
export function langProps(l: Lang) {
  return { lang: langTag[l], dir: langDir[l] };
}
