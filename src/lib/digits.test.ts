import { describe, expect, it } from 'vitest';
import { digitsOf, toAsciiDigits } from './digits';
import { validAction } from '@/components/practice/screens';

describe('numbers typed with Indian keyboards', () => {
  it('converts Devanagari and Urdu digits', () => {
    expect(toAsciiDigits('९८७६५ ४३२१०')).toBe('98765 43210');
    expect(digitsOf('۹۸۷۶۵۴۳۲۱۰')).toBe('9876543210');
    expect(digitsOf('٩٨٧٦٥')).toBe('98765');
  });
  it('practice exercises accept them', () => {
    expect(validAction('upi-pay', 'amount', '५०')).toBe(true);
    expect(validAction('upi-pay', 'pin', '١٢٣٤')).toBe(true);
    expect(validAction('add-contact', 'phone', '९८७६५४३२१०')).toBe(true);
    expect(validAction('online-form', 'name', 'Om')).toBe(true);
    expect(validAction('install-app', 'search', 'डिजीलॉकर')).toBe(true);
  });
});
