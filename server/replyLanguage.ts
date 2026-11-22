import { detectLanguage } from '../src/services/security/scamRules.js';
import type { Lang } from '../src/types/content.js';

/**
 * Answer in the language the person spoke or typed. A Hinglish user's speech is
 * often transcribed in Devanagari, so keep Roman script when their interface is Hinglish.
 */
export function replyLanguage(question: string, uiLang: Lang): Lang {
  const detected = detectLanguage(question);
  if (detected === 'hi' && uiLang === 'hinglish') return 'hinglish';
  return detected;
}
