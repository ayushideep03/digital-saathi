import { describe, expect, it } from 'vitest';
import { GENDERED_USER } from './ai';

const flagged = (t: string) => GENDERED_USER.some((re) => re.test(t));

describe('detecting a gendered way of addressing the user', () => {
  it('flags feminine or masculine forms used for "aap"', () => {
    expect(flagged('क्या आप किसी परेशान करने वाले नंबर को ब्लॉक करना चाहती हैं?')).toBe(true);
    expect(flagged('Kya aap number block karna chahti hain?')).toBe(true);
    expect(flagged('کیا آپ نمبر بلاک کرنا چاہتی ہیں؟')).toBe(true);
  });
  it('accepts neutral wording and feminine nouns', () => {
    expect(flagged('क्या परेशान करने वाला नंबर ब्लॉक करना है?')).toBe(false);
    expect(flagged('ऐसी फ़ाइलें आपके पैसे चुरा सकती हैं।')).toBe(false);
    expect(flagged('Aapki files kharab ho sakti hain.')).toBe(false);
  });
});
