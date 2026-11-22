/**
 * Shared content types for Digital Saathi.
 * Every user-facing string is stored in all three supported languages.
 */
export type Lang = 'en' | 'hi' | 'hinglish' | 'ur' | 'gbm';

/** A string translated into each supported language. */
export type L10n = Record<Lang, string>;

/**
 * Keys of the illustration library (src/components/illustrations).
 * Keep this list in sync with the illustration registry.
 */
export type IllustrationKey =
  | 'phone-home' | 'call' | 'contacts' | 'wifi' | 'text-size' | 'camera' | 'app-store'
  | 'chat' | 'voice-note' | 'video-call' | 'photo-share' | 'document' | 'privacy' | 'block'
  | 'upi' | 'qr' | 'verify-person' | 'payment-status' | 'payment-request' | 'warning'
  | 'gov-locker' | 'gov-app' | 'gov-web' | 'form' | 'pension'
  | 'phishing' | 'link' | 'otp' | 'fake-call' | 'shield'
  | 'map' | 'search' | 'ticket' | 'nearby' | 'official';

export type Difficulty = 'beginner' | 'intermediate';

export interface LessonStep {
  text: L10n;
  /** Optional short safety note or helpful hint shown under the step. */
  tip?: L10n;
  illustration?: IllustrationKey;
}

export interface QuizQuestion {
  question: L10n;
  /** 3 options. */
  options: L10n[];
  correctIndex: number;
  /** Shown after answering: why the correct option is right. */
  explanation: L10n;
}

export interface Lesson {
  id: string;            // e.g. 'm1-home-screen'
  moduleId: ModuleId;
  title: L10n;
  intro: L10n;           // 1–2 short sentences
  difficulty: Difficulty;
  durationMin: number;   // estimated minutes
  illustration: IllustrationKey;
  steps: LessonStep[];   // 4–6 steps, one action each
  /** A real-world practice task the learner tries on their own phone. */
  practice: L10n;
  quiz: QuizQuestion[];  // exactly 2 questions
  /** Practical skill this lesson builds towards (see skills.ts), if any. */
  skillId?: SkillId;
  /** Official source for government / financial facts. */
  source?: { label: string; url: string };
}

export type ModuleId = 'smartphone' | 'whatsapp' | 'payments' | 'government' | 'safety' | 'everyday';

export type SkillId =
  | 'whatsapp-photo' | 'video-call' | 'upi-safety' | 'spot-links'
  | 'official-website' | 'report-fraud' | 'save-contact' | 'wifi-connect';

/* ---------- Scam centre ---------- */

export type ScamCategoryId =
  | 'upi' | 'otp' | 'bank-call' | 'phishing' | 'whatsapp-impersonation'
  | 'job' | 'digital-arrest' | 'customer-care' | 'investment' | 'lottery';

export interface ScamExplainer {
  id: ScamCategoryId;
  title: L10n;
  summary: L10n;            // one line
  howItWorks: L10n;         // high-level, 2–3 sentences, no operational detail
  warningSigns: L10n[];     // 3–4
  staySafe: L10n[];         // 3–4
  ifTargeted: L10n[];       // 2–3
  /** A clearly fictional example message. Use fictional names/numbers/links (example.invalid). */
  example: L10n;
}

export interface SimulatorChoice {
  label: L10n;
  safe: boolean;
  feedback: L10n;
}

export interface SimulatorScenario {
  id: string;
  title: L10n;
  channel: 'sms' | 'whatsapp' | 'call' | 'qr' | 'email';
  sender: string;            // fictional
  message: L10n;             // what the learner sees
  question: L10n;            // "What should you do?"
  choices: SimulatorChoice[]; // 3 choices, exactly one safe
  lesson: L10n;              // takeaway
}

export interface SafetyTip {
  id: string;
  text: L10n;
}

/* ---------- Offline / demo assistant knowledge base ---------- */

export interface KnowledgeEntry {
  id: string;
  /** Lower-case match terms in English, romanised Hindi and Devanagari. */
  keywords: string[];
  answer: L10n;          // 1–2 short sentences
  steps?: L10n[];        // numbered steps, one action each
  safetyNote?: L10n;
  relatedLessonId?: string;
}
