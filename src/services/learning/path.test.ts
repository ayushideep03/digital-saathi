import { describe, expect, it } from 'vitest';
import { allLessons } from '../../content';
import { buildRulePath, baselineScore } from './path';

const ids = allLessons.map((l) => l.id);
const allYes = { 's-contact': 'yes', 's-textsize': 'yes', 's-whatsapp': 'yes', 's-videocall': 'yes', 's-upi': 'yes', 's-forms': 'yes', 's-maps': 'yes', 'k-receive': 1, 'k-otp': 1, 'k-website': 1, 'k-arrest': 2 };

describe('personalised path (rules)', () => {
  it('gives different paths to different learners', () => {
    const a = buildRulePath({ ...allYes, 's-upi': 'no', 'k-receive': 0 }, ['payments'], ids);
    const b = buildRulePath({ ...allYes, 's-forms': 'no' }, ['government'], ids);
    expect(a.lessonIds[0].startsWith('m3-')).toBe(true);
    expect(a.lessonIds).not.toContain('m2-messages'); // knows WhatsApp
    expect(b.lessonIds.some((l) => l.startsWith('m4-'))).toBe(true);
    expect(b.lessonIds).not.toContain('m3-upi-basics'); // knows payments
  });
  it('always puts knowledge gaps first', () => {
    const p = buildRulePath({ ...allYes, 'k-otp': 0 }, [], ids);
    expect(p.lessonIds.slice(0, 2)).toEqual(expect.arrayContaining(['m5-otp-pin']));
  });
  it('never returns an empty path and scores 0–100', () => {
    expect(buildRulePath(allYes, [], ids).lessonIds.length).toBeGreaterThan(0);
    expect(baselineScore(allYes)).toBe(100);
    expect(baselineScore({})).toBe(0);
  });
});
