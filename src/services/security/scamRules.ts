/**
 * Rule-based suspicious-message analysis.
 *
 * Runs in the browser (works offline) and on the server. It never opens or
 * fetches links — it only reads the address text. Results are indicators,
 * not proof: the UI must never say a message is "safe" or "fraud".
 *
 * NOTE: this module must stay free of runtime imports so the serverless
 * functions can bundle it directly.
 */

export type SignalId =
  | 'urgency' | 'threat' | 'otp' | 'pin' | 'payment' | 'collect' | 'link' | 'shortLink'
  | 'badDomain' | 'impersonation' | 'offer' | 'remote' | 'kyc' | 'secrecy' | 'personalInfo';

export type RiskLevel = 'none' | 'verify' | 'suspicious' | 'high';

export type ActionId =
  | 'noClick' | 'noShare' | 'noPay' | 'noInstall' | 'verify' | 'block' | 'report' | 'lostMoney' | 'careful' | 'ask';

export type LinkFlag = 'short' | 'ip' | 'insecure' | 'odd-tld' | 'lookalike' | 'unofficial-gov';

export interface LinkInfo { raw: string; host: string; flags: LinkFlag[] }
export interface Signal { id: SignalId; matches: string[] }
export interface AnalysisResult {
  level: RiskLevel;
  score: number;
  signals: Signal[];
  links: LinkInfo[];
  actions: ActionId[];
}

type Rule = { id: SignalId; weight: number; patterns: RegExp[] };

/* Patterns cover English, Hinglish (romanised Hindi) and Hindi (Devanagari). */
const RULES: Rule[] = [
  {
    id: 'urgency', weight: 2, patterns: [
      /\b(urgent(ly)?|immediately|right now|within \d+\s*(hours?|hrs?|minutes?|mins?)|today only|last chance|expires? (today|soon)|act now|asap|final (notice|warning))\b/i,
      /\b(turant|jaldi|abhi ke abhi|aaj hi|fauran)\b/i,
      /(तुरंत|जल्दी|अभी|आज ही|फ़ौरन|फौरन)/,
      /(فوراً|فورا|جلدی|ابھی|آج ہی)/,
    ],
  },
  {
    id: 'threat', weight: 3, patterns: [
      /\b(will be (blocked|suspended|deactivated|closed|disconnected|cancelled)|account (blocked|suspended|frozen)|legal action|arrest(ed)?|warrant|police case|fir\b|penalty|fine of|court|cbi|customs (seized|department)|narcotics|money laundering|digital arrest)\b/i,
      /\b(band ho jayega|block ho jayega|giraftar|giraftaar|police aa(yegi|egi)|case darj|jail)\b/i,
      /(बंद हो जाएगा|ब्लॉक हो जाएगा|गिरफ्तार|गिरफ़्तार|पुलिस|केस दर्ज|जेल|वारंट|जुर्माना)/,
      /(بند ہو جائے گا|بلاک ہو جائے گا|گرفتار|پولیس|مقدمہ|جیل|وارنٹ|جرمانہ)/,
    ],
  },
  {
    id: 'otp', weight: 4, patterns: [
      /\b(share|send|tell|provide|give|forward|read out|enter)\b[^.\n]{0,30}\b(otp|one[- ]time password|verification code|code)\b/i,
      /\b(otp|verification code)\b[^.\n]{0,30}\b(share|send|tell|provide|give|forward|bata(o|iye|yen)?|bhej(o|iye|en)?)\b/i,
      /(ओटीपी|otp|कोड)[^।\n]{0,30}(बताएं|बताइए|बताओ|भेजें|भेजो|शेयर|बतावा|भेजा)/i,
      /(او ٹی پی|اوٹی پی|کوڈ)[^۔\n]{0,30}(بتائیں|بتاؤ|بھیجیں|بھیجو|شیئر)/,
    ],
  },
  {
    id: 'pin', weight: 4, patterns: [
      /\b(share|send|tell|provide|give|enter|type)\b[^.\n]{0,30}\b(upi pin|atm pin|pin|cvv|password|mpin|net ?banking)\b/i,
      /\b(upi pin|atm pin|mpin|cvv)\b[^.\n]{0,30}\b(share|send|tell|bata(o|iye)?|bhej(o|iye)?|daal(o|iye|ein))\b/i,
      /(पिन|पासवर्ड|सीवीवी)[^।\n]{0,30}(बताएं|बताइए|बताओ|भेजें|डालें|शेयर|बतावा)/,
      /(پن|پاس ورڈ|سی وی وی)[^۔\n]{0,30}(بتائیں|بتاؤ|بھیجیں|ڈالیں|شیئر)/,
    ],
  },
  {
    id: 'payment', weight: 2, patterns: [
      /\b(pay|payment|transfer|deposit|send money|processing fee|registration fee|security deposit|refundable|charges?|rs\.?\s?\d+|₹\s?\d+|inr\s?\d+)\b/i,
      /\b(paise (bhej|de|jama)|fee (bhar|jama)|payment kar)\b/i,
      /(भुगतान|पैसे भेज|पैसा भेजा|फीस|शुल्क|जमा कर)/,
      /(ادائیگی|پیسے بھیج|فیس|رقم جمع)/,
    ],
  },
  {
    id: 'collect', weight: 4, patterns: [
      /\b(scan|enter (your )?(upi )?pin)\b[^.\n]{0,40}\b(receive|get|credit(ed)?|refund|cashback|prize)\b/i,
      /\b(receive|get|credit|refund|cashback)\b[^.\n]{0,40}\b(scan (the )?qr|enter (your )?(upi )?pin|approve (the )?request)\b/i,
      /\b(paise (paane|lene) ke liye)\b[^.\n]{0,30}\b(scan|pin)\b/i,
      /(पैसे पाने के लिए|रिफंड के लिए)[^।\n]{0,30}(स्कैन|पिन)/,
    ],
  },
  {
    id: 'impersonation', weight: 1, patterns: [
      /\b(bank|sbi|hdfc|icici|axis|pnb|bank of baroda|rbi|npci|paytm|phonepe|google pay|gpay|customer care|helpdesk|support team|income tax|electricity (board|department)|bijli|courier|fedex|dhl|india post|trai|telecom|police|cyber cell|cbi|customs|uidai|aadhaar|epfo|government of india)\b/i,
      /(बैंक|बिजली विभाग|पुलिस|आयकर|कस्टमर केयर|सरकार|आधार)/,
      /(بینک|بجلی|پولیس|انکم ٹیکس|کسٹمر کیئر|سرکار|آدھار)/,
    ],
  },
  {
    id: 'offer', weight: 3, patterns: [
      /\b(you (have )?won|winner|lottery|lucky draw|prize|jackpot|free gift|reward points? (expir|redeem)|cashback of|guaranteed (returns?|profit|income)|double your money|earn (rs\.?|₹)?\s?\d+[\d,]*\s*(per|a|daily|\/)\s*(day|daily|week)|work from home|part[- ]time job|like (videos|youtube)|investment (plan|scheme) with)\b/i,
      /\b(inaam|lottery lagi|jeet(a|e) hai|ghar baithe kamai|paisa double)\b/i,
      /(इनाम|लॉटरी|जीत|ईनाम|घर बैठे कमाई|पैसा डबल|मुफ़्त|मुफ्त उपहार)/,
      /(انعام|لاٹری|جیت|گھر بیٹھے کمائی|پیسہ ڈبل|مفت)/,
    ],
  },
  {
    id: 'remote', weight: 4, patterns: [
      /\b(anydesk|any desk|teamviewer|team viewer|quicksupport|quick support|rustdesk|airdroid|screen ?shar(e|ing)|remote access|install (this|the|an?) (app|apk)|download (this|the) (app|apk)|\.apk\b)/i,
      /(स्क्रीन शेयर|ऐप डाउनलोड करें|ऐप इंस्टॉल)/,
    ],
  },
  {
    id: 'kyc', weight: 3, patterns: [
      /\b(kyc|re-?kyc|pan (card )?(update|link)|aadhaar (update|link)|verify your (account|details|identity)|update your (account|details|pan)|account verification|reactivate)\b/i,
      /(केवाईसी|खाता अपडेट|पैन अपडेट|अकाउंट वेरिफाई)/,
      /(کے وائی سی|کھاتہ اپڈیٹ|اکاؤنٹ ویریفائی)/,
    ],
  },
  {
    id: 'secrecy', weight: 3, patterns: [
      /\b(do not tell|don'?t tell|keep (this|it) (secret|confidential)|do not inform|don'?t inform|without telling)\b[^.\n]{0,40}/i,
      /\b(kisi ko mat batana|kisi ko na batayein|gupt rakhein)\b/i,
      /(किसी को मत बताना|किसी को न बताएं|गुप्त रखें|कै थैं नी बतावा)/,
      /(کسی کو مت بتانا|کسی کو نہ بتائیں|راز رکھیں)/,
    ],
  },
  {
    id: 'personalInfo', weight: 2, patterns: [
      /\b(share|send|provide|enter|update)\b[^.\n]{0,30}\b(aadhaar|aadhar|pan|card number|account number|debit card|credit card|date of birth|bank details)\b/i,
      /(आधार नंबर|खाता संख्या|कार्ड नंबर)[^।\n]{0,20}(भेजें|बताएं)/,
    ],
  },
];

/** Negation inside, or right before, a matched phrase ("do not share your OTP"). */
const NEGATION = /\b(do not|don'?t|never|not to|mat|na)\b|न करें|ना करें|मत|نہ کریں|مت/i;
function isNegated(text: string, match: string): boolean {
  const at = text.indexOf(match);
  const before = at > 0 ? text.slice(Math.max(0, at - 20), at) : '';
  return NEGATION.test(match) || NEGATION.test(before);
}

const SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'cutt.ly', 'is.gd', 'rb.gy', 'shorturl.at', 'goo.gl', 'ow.ly', 't.ly', 'tiny.cc', 'rebrand.ly', 'shorte.st', 'v.gd', 'bitly.ws', 'u.to'];
const ODD_TLDS = ['xyz', 'top', 'click', 'online', 'site', 'live', 'buzz', 'icu', 'cyou', 'shop', 'rest', 'vip', 'work', 'support', 'link', 'loan', 'win', 'bid', 'zip', 'mov', 'cfd', 'sbs', 'info'];
const BRANDS = ['sbi', 'hdfc', 'icici', 'axis', 'kotak', 'pnb', 'paytm', 'phonepe', 'gpay', 'googlepay', 'npci', 'rbi', 'uidai', 'aadhaar', 'aadhar', 'kyc', 'incometax', 'epfo', 'irctc', 'amazon', 'flipkart', 'bsnl', 'jio', 'airtel', 'indiapost', 'pmkisan', 'rewards', 'refund'];
const OFFICIAL_HOSTS = [
  'sbi.co.in', 'onlinesbi.sbi', 'sbi.bank.in', 'hdfcbank.com', 'icicibank.com', 'axisbank.com', 'kotak.com', 'pnbindia.in',
  'paytm.com', 'phonepe.com', 'pay.google.com', 'npci.org.in', 'rbi.org.in', 'irctc.co.in', 'amazon.in', 'amazon.com',
  'flipkart.com', 'jio.com', 'airtel.in', 'bsnl.co.in', 'indiapost.gov.in',
];

const KNOWN_TLDS = new Set([
  'com', 'in', 'net', 'org', 'co', 'io', 'me', 'ly', 'gl', 'gd', 'to', 'cc', 'ws', 'us', 'uk', 'info', 'biz', 'app', 'dev',
  'xyz', 'top', 'click', 'online', 'site', 'live', 'buzz', 'icu', 'cyou', 'shop', 'rest', 'vip', 'work', 'support', 'link',
  'loan', 'win', 'bid', 'zip', 'mov', 'cfd', 'sbs', 'tk', 'ml', 'ga', 'cf', 'gq', 'ru', 'cn', 'pk', 'bd', 'gov', 'nic', 'bank', 'sbi', 'at', 'gy',
]);

const URL_RE = /\b((?:https?:\/\/|www\.)[^\s<>"']+|(?:[a-z0-9-]+\.)+[a-z]{2,24}(?:\/[^\s<>"']*)?)/gi;

function hostOf(raw: string): string {
  let s = raw.replace(/^[a-z]+:\/\//i, '');
  s = s.split(/[/?#]/)[0].split('@').pop() ?? s;
  return s.replace(/:\d+$/, '').replace(/[.,;:!)]+$/, '').toLowerCase();
}

function isOfficial(host: string): boolean {
  if (host.endsWith('.gov.in') || host.endsWith('.nic.in')) return true;
  return OFFICIAL_HOSTS.some((h) => host === h || host.endsWith('.' + h));
}

export function extractLinks(text: string): LinkInfo[] {
  const seen = new Set<string>();
  const out: LinkInfo[] = [];
  for (const m of text.matchAll(URL_RE)) {
    const raw = m[0].replace(/[.,;:!)]+$/, '');
    // Bare words joined by a dot ("customer.Your", "Rs.500") are not addresses:
    // without http/www, require a known top-level domain and no capital after the dot.
    if (!/^(https?:\/\/|www\.)/i.test(raw)) {
      const tld = hostOf(raw).split('.').pop() ?? '';
      if (!KNOWN_TLDS.has(tld) || /\.[A-Z]/.test(raw)) continue;
    }
    if (/^\d+(\.\d+)+$/.test(raw)) continue;
    const host = hostOf(raw);
    if (!host || seen.has(host + raw)) continue;
    seen.add(host + raw);
    const flags: LinkFlag[] = [];
    const tld = host.split('.').pop() ?? '';
    if (SHORTENERS.includes(host)) flags.push('short');
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) flags.push('ip');
    if (/^http:\/\//i.test(raw)) flags.push('insecure');
    if (ODD_TLDS.includes(tld)) flags.push('odd-tld');
    if (!isOfficial(host)) {
      const bare = host.replace(/[^a-z]/g, '');
      if (BRANDS.some((b) => bare.includes(b)) || /(verify|update|login|secure|reward|claim|kyc)/.test(host)) flags.push('lookalike');
      if (/gov|govt|sarkari/.test(host)) flags.push('unofficial-gov');
    }
    out.push({ raw, host, flags });
  }
  return out;
}

const CRITICAL: SignalId[] = ['otp', 'pin', 'remote', 'collect'];

export function analyzeMessage(input: string): AnalysisResult {
  const text = input.normalize('NFKC');
  const signals: Signal[] = [];

  for (const rule of RULES) {
    const matches: string[] = [];
    for (const re of rule.patterns) {
      const m = text.match(re);
      if (m) matches.push(m[0].trim().slice(0, 60));
    }
    if (!matches.length) continue;
    // A genuine OTP SMS says "do not share it". Only ignore the OTP/PIN signal when
    // every match is itself negated, so "Send the OTP... do not share with others" still counts.
    if ((rule.id === 'otp' || rule.id === 'pin') && matches.every((m) => isNegated(text, m))) continue;
    signals.push({ id: rule.id, matches: [...new Set(matches)] });
  }

  const links = extractLinks(text);
  if (links.length) {
    signals.push({ id: 'link', matches: links.map((l) => l.host) });
    if (links.some((l) => l.flags.includes('short'))) signals.push({ id: 'shortLink', matches: links.filter((l) => l.flags.includes('short')).map((l) => l.host) });
    const bad = links.filter((l) => l.flags.some((f) => f === 'ip' || f === 'odd-tld' || f === 'lookalike' || f === 'unofficial-gov' || f === 'insecure'));
    if (bad.length) signals.push({ id: 'badDomain', matches: bad.map((l) => l.host) });
  }

  const weights: Record<SignalId, number> = Object.fromEntries(RULES.map((r) => [r.id, r.weight])) as Record<SignalId, number>;
  weights.link = links.every((l) => isOfficial(l.host)) ? 0 : 1;
  weights.shortLink = 2;
  weights.badDomain = 3;

  const score = signals.reduce((s, sig) => s + (weights[sig.id] ?? 1), 0);
  const ids = new Set(signals.map((s) => s.id));
  const hasCritical = CRITICAL.some((c) => ids.has(c));

  let level: RiskLevel;
  if (score >= 7 || (hasCritical && signals.length >= 2)) level = 'high';
  else if (score >= 4 || hasCritical) level = 'suspicious';
  else if (score >= 1) level = 'verify';
  else level = 'none';

  return { level, score, signals, links, actions: recommendActions(ids, level) };
}

function recommendActions(ids: Set<SignalId>, level: RiskLevel): ActionId[] {
  const a: ActionId[] = [];
  if (ids.has('link') || ids.has('shortLink') || ids.has('badDomain')) a.push('noClick');
  if (ids.has('otp') || ids.has('pin') || ids.has('personalInfo') || ids.has('kyc')) a.push('noShare');
  if (ids.has('payment') || ids.has('collect') || ids.has('offer')) a.push('noPay');
  if (ids.has('remote')) a.push('noInstall');
  if (level !== 'none') a.push('verify');
  if (level === 'suspicious' || level === 'high') a.push('block', 'report', 'lostMoney');
  if (level === 'none') a.push('careful');
  a.push('ask');
  return [...new Set(a)];
}

/* ---------- Helpers shared with the assistant ---------- */

const HINGLISH_WORDS = new Set([
  'hai', 'hain', 'nahi', 'nahin', 'mujhe', 'mera', 'mere', 'meri', 'kaise', 'kya', 'kyun', 'karna', 'karo', 'kare', 'karein',
  'sikhao', 'sikhaiye', 'chal', 'raha', 'rahi', 'rahe', 'hoon', 'hun', 'aap', 'ko', 'ka', 'ki', 'ke', 'mein', 'me', 'par', 'pe',
  'bhejna', 'bhejo', 'bheje', 'paise', 'kaun', 'kab', 'kahan', 'batao', 'bataiye', 'samjhao', 'chahiye', 'hota', 'hoti', 'gaya',
  'gayi', 'tha', 'thi', 'aur', 'ya', 'bhi', 'kuch', 'sab', 'apna', 'apne', 'wala', 'wali', 'haan', 'ji', 'kar', 'lagao', 'dekhe',
]);

/** Common Garhwali words that are absent or rare in standard Hindi. */
const GARHWALI_WORDS = ['छौं', 'छन', 'छयो', 'नी', 'क्य', 'कनै', 'मेरु', 'तुमरु', 'थैं', 'चांदा', 'चांदु', 'करणु', 'भेजण', 'सिखण', 'जाणु', 'चलणु', 'बतावा', 'खोला', 'अर', 'वेकु', 'कख', 'किलै', 'मि', 'करूं'];

/** Detects Urdu (Arabic script), Hindi or Garhwali (Devanagari), Hinglish (romanised Hindi) or English. */
export function detectLanguage(text: string): 'hi' | 'hinglish' | 'en' | 'ur' | 'gbm' {
  const letters = text.replace(/[^\p{L}]/gu, '');
  if (!letters) return 'en';
  const arab = (text.match(/[؀-ۿݐ-ݿ]/g) ?? []).length;
  if (arab / letters.length > 0.3) return 'ur';
  const deva = (text.match(/[ऀ-ॿ]/g) ?? []).length;
  if (deva / letters.length > 0.3) {
    const words = text.split(/[\s,.!?।]+/);
    return words.filter((w) => GARHWALI_WORDS.includes(w)).length >= 2 ? 'gbm' : 'hi';
  }
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  const hits = words.filter((w) => HINGLISH_WORDS.has(w)).length;
  if (hits >= 2 || (words.length > 0 && hits / words.length >= 0.25)) return 'hinglish';
  return 'en';
}

/** True if a question appears to include an actual secret (OTP / PIN / card / Aadhaar). */
export function containsSensitiveData(text: string): boolean {
  const t = text.toLowerCase();
  const mentionsSecret = /\b(otp|pin|password|passcode|cvv|mpin)\b|ओटीपी|पिन|पासवर्ड|او ٹی پی|پن کوڈ|پاس ورڈ/i.test(t);
  if (mentionsSecret && /\b\d{4,8}\b/.test(t)) return true;
  if (/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/.test(t)) return true; // card number
  if (/\b\d{4}\s?\d{4}\s?\d{4}\b/.test(t)) return true; // Aadhaar-like 12 digits
  return false;
}

/** Removes long numbers and email addresses before text leaves the device. */
export function redact(text: string): string {
  return text
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]')
    .replace(/(?:\+?\d[\s-]?){6,}/g, '[number] ')
    .trim();
}
