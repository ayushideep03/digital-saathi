import { describe, expect, it } from 'vitest';
import { analyzeMessage } from '@/services/security/scamRules';
import { SAMPLES } from './MessageCheckerPage';

describe('message checker samples in every language', () => {
  for (const [lang, [bank, prize, family]] of Object.entries(SAMPLES)) {
    it(`${lang}: flags the two scams and not the family message`, () => {
      expect(analyzeMessage(bank).level, bank).toBe('high');
      expect(['suspicious', 'high'], prize).toContain(analyzeMessage(prize).level);
      expect(['none', 'verify'], family).toContain(analyzeMessage(family).level);
    });
  }
});
