/** Converts Devanagari (०-९) and Urdu/Arabic (۰-۹, ٠-٩) digits to 0-9, so numbers typed with an Indian keyboard work. */
export function toAsciiDigits(s: string): string {
  return s.replace(/[०-९۰-۹٠-٩]/g, (d) => {
    for (const set of ['०१२३४५६७८९', '۰۱۲۳۴۵۶۷۸۹', '٠١٢٣٤٥٦٧٨٩']) {
      const i = set.indexOf(d);
      if (i >= 0) return String(i);
    }
    return d;
  });
}

/** Digits only, in 0-9. */
export const digitsOf = (s: string) => toAsciiDigits(s).replace(/\D/g, '');
