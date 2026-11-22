import { describe, expect, it } from 'vitest';
import { analyzeMessage, containsSensitiveData, detectLanguage, extractLinks, redact } from './scamRules';

describe('analyzeMessage', () => {
  it('flags a KYC phishing SMS as high risk', () => {
    const r = analyzeMessage('Dear customer your SBI account will be blocked today. Update KYC immediately at http://sbi-kyc-update.xyz/login');
    expect(r.level).toBe('high');
    const ids = r.signals.map((s) => s.id);
    expect(ids).toEqual(expect.arrayContaining(['urgency', 'threat', 'kyc', 'badDomain']));
    expect(r.actions).toContain('noClick');
  });

  it('flags an OTP request', () => {
    const r = analyzeMessage('Sir I am calling from bank, please share the OTP you received to stop the block.');
    expect(r.signals.map((s) => s.id)).toContain('otp');
    expect(['suspicious', 'high']).toContain(r.level);
  });

  it('does not treat a normal OTP delivery as a request', () => {
    const r = analyzeMessage('123456 is your OTP for login. Do not share it with anyone.');
    expect(r.signals.map((s) => s.id)).not.toContain('otp');
  });

  it('flags "scan QR to receive money"', () => {
    const r = analyzeMessage('Scan this QR code and enter your UPI PIN to receive Rs 5000 cashback');
    expect(r.signals.map((s) => s.id)).toContain('collect');
    expect(r.level).toBe('high');
  });

  it('understands Hindi and Hinglish', () => {
    expect(analyzeMessage('आपका खाता बंद हो जाएगा, तुरंत ओटीपी बताएं').level).toBe('high');
    expect(analyzeMessage('Aapki lottery lagi hai, paise bhejo turant').signals.length).toBeGreaterThan(1);
  });

  it('understands Urdu', () => {
    const r = analyzeMessage('آپ کا بینک اکاؤنٹ آج بند ہو جائے گا، فوراً او ٹی پی بتائیں');
    expect(r.level).toBe('high');
    expect(r.signals.map((s) => s.id)).toEqual(expect.arrayContaining(['urgency', 'threat', 'otp']));
  });

  it('returns no warning signs for an ordinary family message', () => {
    const r = analyzeMessage('Papa, I will reach home by 7 pm. Please keep the gate open.');
    expect(r.level).toBe('none');
  });

  it('flags screen-sharing apps', () => {
    expect(analyzeMessage('Please install AnyDesk so our customer care can help you').signals.map((s) => s.id)).toContain('remote');
  });
});

describe('false positives and negatives', () => {
  it('keeps the OTP signal when a request is followed by "do not share"', () => {
    const r = analyzeMessage('Your SBI account will be blocked today. Send the OTP you received to our number to verify. Do not share this with anyone else.');
    expect(r.signals.map((s) => s.id)).toContain('otp');
    expect(r.level).toBe('high');
  });
  it('does not read missing spaces after full stops as links', () => {
    expect(extractLinks('Dear customer.Your parcel is delayed.Please wait')).toEqual([]);
    expect(analyzeMessage('Dear customer.Your parcel is delayed.Please wait').level).toBe('none');
  });
  it('does not treat words like "helping" as a PIN', () => {
    expect(containsSensitiveData('Helping my mother with pension form 2024')).toBe(false);
    expect(containsSensitiveData('my pin is 4321')).toBe(true);
  });
});

describe('links', () => {
  it('identifies shorteners and official domains without fetching', () => {
    const links = extractLinks('Visit bit.ly/abc or https://www.digilocker.gov.in now');
    expect(links.find((l) => l.host === 'bit.ly')?.flags).toContain('short');
    expect(links.find((l) => l.host === 'www.digilocker.gov.in')?.flags).toEqual([]);
  });
});

describe('helpers', () => {
  it('detects language', () => {
    expect(detectLanguage('मुझे फोटो भेजना है')).toBe('hi');
    expect(detectLanguage('Mere phone mein internet nahi chal raha')).toBe('hinglish');
    expect(detectLanguage('How do I identify a fake bank call?')).toBe('en');
    expect(detectLanguage('مجھے واٹس ایپ پر تصویر بھیجنا سکھائیں')).toBe('ur');
    expect(detectLanguage('मेरु फोन मा इंटरनेट नी चलणु, क्य करूं?')).toBe('gbm');
  });
  it('detects secrets and redacts numbers', () => {
    expect(containsSensitiveData('my otp is 482913')).toBe(true);
    expect(containsSensitiveData('what is an otp?')).toBe(false);
    expect(redact('call 98765 43210 or mail a@b.com')).not.toMatch(/\d{5}/);
  });
});
