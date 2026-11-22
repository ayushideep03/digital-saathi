import { describe, expect, it } from 'vitest';
import { allLessons } from './index';
import { scamExplainers } from './scams';
import { simulatorScenarios } from './simulator';
import { safetyTips } from './tips';
import { knowledgeBase } from './knowledge';
import { practiceSims } from './practice';
import { assessmentQuestions, goalOptions, selfOptions } from './assessment';
import { matchKnowledge } from '../services/ai/knowledgeMatcher';

const LANGS = ['en', 'hi', 'hinglish', 'ur', 'gbm'];
/** Collect every L10n-shaped object in a value. */
function l10ns(v: unknown, out: Record<string, string>[] = []): Record<string, string>[] {
  if (Array.isArray(v)) v.forEach((x) => l10ns(x, out));
  else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if (LANGS.every((l) => l in o)) out.push(o as Record<string, string>);
    else Object.values(o).forEach((x) => l10ns(x, out));
  }
  return out;
}

describe('translations', () => {
  it('every content string is translated into all five languages', () => {
    const all = l10ns([allLessons, scamExplainers, simulatorScenarios, safetyTips, knowledgeBase, practiceSims, assessmentQuestions, goalOptions, selfOptions]);
    expect(all.length).toBeGreaterThan(1000);
    const blanks = all.filter((x) => LANGS.some((l) => typeof x[l] !== 'string' || !x[l].trim()));
    expect(blanks).toEqual([]);
    // Urdu must be in Urdu script, Garhwali in Devanagari.
    expect(all.filter((x) => !/[؀-ۿ]/.test(x.ur) && /[a-z]{4}/i.test(x.en) && !/^[\x20-\x7E]+$/.test(x.hi)).length).toBe(0);
    expect(all.filter((x) => !/[ऀ-ॿ]/.test(x.gbm) && /[ऀ-ॿ]/.test(x.hi)).length).toBe(0);
  });

  it('offline assistant understands Urdu and Garhwali questions', () => {
    expect(matchKnowledge('مجھے واٹس ایپ پر تصویر بھیجنا سکھائیں', 'ur').relatedLessonId).toBe('m2-share-photos');
    expect(matchKnowledge('मेरु फोन मा इंटरनेट नी चलणु', 'gbm').noMatch).toBeFalsy();
    const ur = matchKnowledge('او ٹی پی کوئی مانگے تو کیا کروں', 'ur');
    expect(ur.noMatch).toBeFalsy();
    expect(/[؀-ۿ]/.test(ur.intro)).toBe(true);
  });
});

describe('offline guide matching', () => {
  it('does not confuse Hindi words that differ only by vowel signs', () => {
    expect(matchKnowledge('बिजली का बिल कैसे भरें', 'hi').relatedLessonId).not.toBe('m2-voice-notes');
  });
});
