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
  saveProgress(p: LessonProgress): Promise<void>;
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
  /** Demo only. */
  reset?(): Promise<void>;
}
