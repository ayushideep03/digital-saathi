import { describe, expect, it } from 'vitest';
import { PT, fillLabels } from './practiceText';
import { practiceSims } from './practice';
import type { L10n } from '../types/content';

const LANGS = ['en', 'hi', 'hinglish', 'ur', 'gbm'] as const;

describe('practice screen text', () => {
  it('has every label in all five languages', () => {
    for (const [key, v] of Object.entries(PT)) for (const l of LANGS) expect(v[l]?.trim(), `${key}.${l}`).toBeTruthy();
  });

  it('Hindi, Urdu and Garhwali labels are not left in English', () => {
    const latinOnly = /^[\x20-\x7E₹–—“”’]+$/;
    // Allowed as-is: numbers and symbols only.
    for (const [key, v] of Object.entries(PT)) {
      for (const l of ['hi', 'ur', 'gbm'] as const) expect(latinOnly.test(v[l]) && /[a-z]{3}/i.test(v[l]), `${key}.${l}: ${v[l]}`).toBe(false);
    }
  });

  it('every {label} in an instruction exists, so instructions match the screen', () => {
    const texts: L10n[] = practiceSims.flatMap((s) => [s.title, s.desc, s.done, ...(s.safety ? [s.safety] : []), ...s.steps.flatMap((st) => [st.instruction, ...(st.wrongHint ? [st.wrongHint] : [])])]);
    for (const t of texts) for (const l of LANGS) {
      const filled = fillLabels(t[l], l);
      expect(filled, filled).not.toMatch(/\{\w+\}/);
    }
  });

  it('a Hindi instruction names the Hindi button', () => {
    const step = practiceSims.find((s) => s.id === 'upi-pay')!.steps.find((s) => s.expect === 'name-ok')!;
    expect(fillLabels(step.instruction.hi, 'hi')).toContain('नाम सही है');
    expect(fillLabels(step.instruction.en, 'en')).toContain('Name is correct');
  });
});
