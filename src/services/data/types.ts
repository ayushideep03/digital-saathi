import type { Lang, ModuleId } from '@/types/content';

export type Role = 'learner' | 'volunteer' | 'admin';

export interface UserProfile {
  userId: string;
  preferredLanguage: Lang;
  accessibilityPreferences: Record<string, unknown>;
  role: Role;
  createdAt: string;
  displayName?: string;
}

export interface ProgressOptions { onCreate?: ProgressPatch; startLesson?: boolean }
export type ProgressPatch = Partial<Pick<LessonProgress, 'completionStatus' | 'quizScore' | 'practiced' | 'completedAt' | 'viewedAt' | 'exerciseDoneAt'>>;

export type CompletionStatus = 'not_started' | 'in_progress' | 'completed';
export type AssessmentStatus = 'not_assessed' | 'demonstrated';

export interface LessonProgress {
  userId: string;
  lessonId: string;
  completionStatus: CompletionStatus;
  /** Best quiz score as a percentage, or null if not taken. */
  quizScore: number | null;
  /** Learner says they tried the task on their own phone (self-reported). */
  practiced: boolean;
  /** Only set by a volunteer after observing the learner. */
  practicalAssessmentStatus: AssessmentStatus;
  assessedBy?: string;
  assessedAt?: string;
  completedAt?: string;
  /** When the learner last opened this lesson. */
  viewedAt?: string;
  /** When the learner finished this lesson's "Learn by Doing" exercise. */
  exerciseDoneAt?: string;
  updatedAt: string;
}

export interface QuizResult {
  resultId: string;
  userId: string;
  lessonId: string;
  score: number;
  total: number;
  createdAt: string;
}

export type RequestCategory = ModuleId | 'other';
export type RequestStatus = 'pending' | 'assigned' | 'in_progress' | 'resolved';
export type ContactPreference = 'inPerson' | 'phone' | 'whatsapp';
export type ComfortLevel = 'new' | 'some' | 'stuck';

export interface HelpRequest {
  requestId: string;
  userId: string;
  type: 'help' | 'workshop';
  category: RequestCategory;
  description: string;
  level: ComfortLevel;
  preferredLanguage: Lang;
  contactPreference: ContactPreference;
  status: RequestStatus;
  assignedVolunteerId: string | null;
  notes: string;
  workshop?: { place: string; size: number };
  createdAt: string;
  updatedAt: string;
}

/** Stored separately with restricted access; only exists with consent. */
export interface RequestContact {
  firstName: string;
  phone: string;
  consentAt: string;
}

export interface Volunteer {
  volunteerId: string;
  name: string;
  availableLanguages: Lang[];
  assignedRequests: number;
}

export interface Workshop {
  workshopId: string;
  location: string;
  date: string;
  attendanceCount: number;
  preScoreAvg: number | null;
  postScoreAvg: number | null;
  feedbackSummary: string;
}

export interface Feedback {
  feedbackId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

/** Personalised learning path built from the baseline check-up. */
export interface LearningPlan {
  createdAt: string;
  /** Answers: self-rating ('yes' | 'help' | 'no') or chosen option index for knowledge questions. */
  answers: Record<string, string | number>;
  goals: ModuleId[];
  /** 0–100 score from the check-up (used as the "before" score). */
  baselineScore: number;
  /** Ordered lessons for this learner. */
  lessonIds: string[];
  /** Short reason per lesson (written by the AI, or a reason code from the rules). */
  reasons: Record<string, string>;
  /** Encouraging summary in the learner's language. */
  message: string;
  source: 'ai' | 'rules';
  lang: Lang;
  /** Every check-up taken, oldest first, to show improvement over time. */
  history: { score: number; date: string }[];
}

export interface AdminStats {
  learners: number;
  volunteers: number;
  sessions: number;
  lessonsCompleted: number;
  requests: number;
  resolved: number;
  attendance: number;
  avgImprovement: number | null;
  byCategory: Record<string, number>;
  byStatus: Record<RequestStatus, number>;
}

export interface NewHelpRequest {
  type: HelpRequest['type'];
  category: RequestCategory;
  description: string;
  level: ComfortLevel;
  preferredLanguage: Lang;
  contactPreference: ContactPreference;
  workshop?: HelpRequest['workshop'];
}

/** Backend-agnostic data access used by every page. */
export interface DataStore {
  readonly kind: 'demo' | 'firebase';
  subscribe(cb: () => void): () => void;

  getProgress(userId: string): Promise<LessonProgress[]>;
  /**
   * Merge a change into a lesson's progress (creates the record if needed).
   * Only the given fields are written, so quick successive updates never undo each other.
   * Learners can never set the practical assessment fields.
   */
  /**
   * Applies `patch` atomically. `opts.onCreate` fields are used only if the record
   * does not exist yet; `opts.startLesson` moves a 'not_started' record to 'in_progress'.
   * The decision is made by the store, never from data the page may have failed to load.
   */
  updateProgress(userId: string, lessonId: string, patch: ProgressPatch, opts?: ProgressOptions): Promise<void>;
  addQuizResult(r: Omit<QuizResult, 'resultId'>): Promise<void>;
  getQuizResults(userId: string): Promise<QuizResult[]>;
  logSession(userId: string, lessonId: string): Promise<void>;

  createHelpRequest(userId: string, req: NewHelpRequest, contact: RequestContact | null): Promise<string>;
  listMyRequests(userId: string): Promise<HelpRequest[]>;
  listRequests(): Promise<HelpRequest[]>;
  getContact(requestId: string): Promise<RequestContact | null>;
  updateRequest(requestId: string, patch: Partial<Pick<HelpRequest, 'status' | 'assignedVolunteerId' | 'notes'>>): Promise<void>;
  recordAssessment(learnerId: string, lessonId: string, volunteerId: string): Promise<void>;

  listVolunteers(): Promise<Volunteer[]>;
  listWorkshops(): Promise<Workshop[]>;
  addFeedback(f: Omit<Feedback, 'feedbackId' | 'createdAt'>): Promise<void>;

  getAdminStats(opts: { sinceDays: number | null; category: string | 'all' }): Promise<AdminStats>;
  getLearningPlan(userId: string): Promise<LearningPlan | null>;
  saveLearningPlan(userId: string, plan: LearningPlan): Promise<void>;

  /** Demo only. */
  reset?(): Promise<void>;
}
