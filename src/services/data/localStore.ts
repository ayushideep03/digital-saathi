/**
 * Demo-mode data store. Persists to localStorage on this device only and is
 * seeded with clearly fictional sample data (no real people or results).
 */
import { readStore, uid, writeStore } from '@/lib/utils';
import { allLessons } from '@/content';
import type { Lang } from '@/types/content';
import { computeStats } from './stats';
import type {
  DataStore, Feedback, HelpRequest, LessonProgress, NewHelpRequest, QuizResult, RequestCategory, RequestContact,
  RequestStatus, Volunteer, Workshop, ComfortLevel, ContactPreference,
} from './types';

const KEY = 'ds.demo.v1';

interface DemoDB {
  learnerIds: string[];
  progress: LessonProgress[];
  quizResults: QuizResult[];
  sessions: { userId: string; lessonId: string; createdAt: string }[];
  requests: HelpRequest[];
  contacts: Record<string, RequestContact>;
  volunteers: Volunteer[];
  workshops: Workshop[];
  feedback: Feedback[];
}

export const DEMO_LEARNER_ID = 'demo-learner';
export const DEMO_VOLUNTEER_ID = 'vol-aarav';
export const DEMO_ADMIN_ID = 'demo-admin';

/** Deterministic pseudo-random generator so the demo looks the same each reset. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

const daysAgo = (n: number, hour = 11) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

function seed(): DemoDB {
  const r = rng(42);
  const pick = <T,>(arr: T[]) => arr[Math.floor(r() * arr.length)];

  const volunteers: Volunteer[] = [
    { volunteerId: DEMO_VOLUNTEER_ID, name: 'Aarav S. (demo)', availableLanguages: ['hi', 'en', 'hinglish'], assignedRequests: 0 },
    { volunteerId: 'vol-priya', name: 'Priya N. (demo)', availableLanguages: ['hi', 'hinglish'], assignedRequests: 0 },
    { volunteerId: 'vol-mohit', name: 'Mohit R. (demo)', availableLanguages: ['en', 'hinglish'], assignedRequests: 0 },
    { volunteerId: 'vol-sneha', name: 'Sneha K. (demo)', availableLanguages: ['hi', 'en'], assignedRequests: 0 },
  ];

  const learnerIds = Array.from({ length: 46 }, (_, i) => `learner-${String(i + 1).padStart(3, '0')}`);
  const progress: LessonProgress[] = [];
  const quizResults: QuizResult[] = [];
  const sessions: DemoDB['sessions'] = [];

  for (const id of learnerIds) {
    const n = Math.floor(r() * 9);
    const lessons = [...allLessons].sort(() => r() - 0.5).slice(0, n);
    for (const l of lessons) {
      const ago = Math.floor(r() * 120);
      const done = r() > 0.25;
      const score = done ? (r() > 0.3 ? 100 : 50) : null;
      progress.push({
        userId: id, lessonId: l.id, completionStatus: done ? 'completed' : 'in_progress', quizScore: score,
        practiced: done && r() > 0.4, practicalAssessmentStatus: done && l.skillId && r() > 0.6 ? 'demonstrated' : 'not_assessed',
        completedAt: done ? daysAgo(ago) : undefined, updatedAt: daysAgo(ago),
      });
      sessions.push({ userId: id, lessonId: l.id, createdAt: daysAgo(ago + 1) });
      if (r() > 0.5) sessions.push({ userId: id, lessonId: l.id, createdAt: daysAgo(ago) });
      if (score != null) quizResults.push({ resultId: uid('q'), userId: id, lessonId: l.id, score: score === 100 ? 2 : 1, total: 2, createdAt: daysAgo(ago) });
    }
  }

  // The demo learner has started a few lessons so "Continue learning" has content.
  const mine: [string, LessonProgress['completionStatus'], number | null, number][] = [
    ['m1-home-screen', 'completed', 100, 12], ['m1-calls', 'completed', 50, 10], ['m1-save-contacts', 'completed', 100, 6],
    ['m2-messages', 'completed', 100, 3], ['m2-share-photos', 'in_progress', null, 1], ['m5-otp-pin', 'in_progress', null, 0],
  ];
  for (const [lessonId, status, score, ago] of mine) {
    progress.push({
      userId: DEMO_LEARNER_ID, lessonId, completionStatus: status, quizScore: score, practiced: status === 'completed',
      practicalAssessmentStatus: lessonId === 'm1-save-contacts' ? 'demonstrated' : 'not_assessed',
      assessedBy: lessonId === 'm1-save-contacts' ? 'vol-priya' : undefined,
      completedAt: status === 'completed' ? daysAgo(ago) : undefined, updatedAt: daysAgo(ago),
    });
    sessions.push({ userId: DEMO_LEARNER_ID, lessonId, createdAt: daysAgo(ago) });
    if (score != null) quizResults.push({ resultId: uid('q'), userId: DEMO_LEARNER_ID, lessonId, score: score === 100 ? 2 : 1, total: 2, createdAt: daysAgo(ago) });
  }

  const cats: RequestCategory[] = ['smartphone', 'whatsapp', 'payments', 'government', 'safety', 'everyday', 'other'];
  const statuses: RequestStatus[] = ['pending', 'pending', 'assigned', 'in_progress', 'resolved', 'resolved', 'resolved'];
  const descriptions: Record<RequestCategory, string[]> = {
    smartphone: ['Want to learn to increase the font size on my phone.', 'Phone storage is full, photos not saving.'],
    whatsapp: ['Want to video call my grandson in Pune.', 'How to send a PDF document on WhatsApp.'],
    payments: ['First time using UPI, want someone to guide me.', 'Payment shows pending, not sure what to do.'],
    government: ['Need help opening DigiLocker.', 'Want to understand Jeevan Pramaan for pension.'],
    safety: ['Received a call saying my electricity will be cut tonight.', 'Got a message about a prize, is it real?'],
    everyday: ['Want to learn Google Maps to reach the hospital.', 'Want to book a train ticket on IRCTC.'],
    other: ['Want to learn to use email.'],
  };
  const names = ['Kamla', 'Ramesh', 'Sushila', 'Harish', 'Savitri', 'Mahesh', 'Pushpa', 'Dinesh', 'Shanti', 'Gopal', 'Meena', 'Suresh'];
  const langs: Lang[] = ['hi', 'hi', 'hinglish', 'en'];
  const prefs: ContactPreference[] = ['inPerson', 'phone', 'whatsapp'];
  const levels: ComfortLevel[] = ['new', 'some', 'stuck'];

  const requests: HelpRequest[] = [];
  const contacts: Record<string, RequestContact> = {};
  for (let i = 0; i < 26; i++) {
    const category = pick(cats);
    const status = i < 3 ? 'pending' : pick(statuses);
    const ago = Math.floor(r() * 80) + (i < 3 ? 0 : 1);
    const vol = status === 'pending' ? null : pick(volunteers).volunteerId;
    const contactPreference = pick(prefs);
    const requestId = `req-${String(i + 1).padStart(3, '0')}`;
    requests.push({
      requestId, userId: pick(learnerIds), type: 'help', category, description: pick(descriptions[category]),
      level: pick(levels), preferredLanguage: pick(langs), contactPreference, status, assignedVolunteerId: vol,
      notes: status === 'resolved' ? 'Practised together for 20 minutes. Learner did it independently at the end.' : '',
      createdAt: daysAgo(ago), updatedAt: daysAgo(Math.max(0, ago - 2)),
    });
    if (contactPreference !== 'inPerson') {
      contacts[requestId] = { firstName: `${pick(names)} (fictional)`, phone: `9000000${String(100 + i).padStart(3, '0')}`, consentAt: daysAgo(ago) };
    }
  }
  // One request from the demo learner so "My requests" is not empty.
  requests.push({
    requestId: 'req-demo-1', userId: DEMO_LEARNER_ID, type: 'help', category: 'whatsapp', description: 'Want to learn video calling my grandson.',
    level: 'new', preferredLanguage: 'hi', contactPreference: 'inPerson', status: 'assigned', assignedVolunteerId: DEMO_VOLUNTEER_ID,
    notes: '', createdAt: daysAgo(2), updatedAt: daysAgo(1),
  });
  requests.push({
    requestId: 'req-workshop-1', userId: 'learner-007', type: 'workshop', category: 'safety', description: 'Session on UPI and phone call scams for our senior citizens’ group.',
    level: 'some', preferredLanguage: 'hi', contactPreference: 'phone', status: 'pending', assignedVolunteerId: null, notes: '',
    workshop: { place: 'Civil Lines (fictional group)', size: 25 }, createdAt: daysAgo(4), updatedAt: daysAgo(4),
  });
  contacts['req-workshop-1'] = { firstName: 'Harish (fictional)', phone: '9000000999', consentAt: daysAgo(4) };

  for (const v of volunteers) v.assignedRequests = requests.filter((q) => q.assignedVolunteerId === v.volunteerId && q.status !== 'resolved').length;

  const workshops: Workshop[] = [
    { workshopId: 'ws-1', location: 'Civil Lines community hall (sample)', date: daysAgo(84), attendanceCount: 22, preScoreAvg: 41, postScoreAvg: 72, feedbackSummary: 'Participants asked for more practice on UPI.' },
    { workshopId: 'ws-2', location: 'Ramnagar senior citizens’ group (sample)', date: daysAgo(61), attendanceCount: 18, preScoreAvg: 38, postScoreAvg: 69, feedbackSummary: 'Video calling was the most popular topic.' },
    { workshopId: 'ws-3', location: 'Adarsh Nagar society (sample)', date: daysAgo(40), attendanceCount: 27, preScoreAvg: 45, postScoreAvg: 78, feedbackSummary: 'Requested a follow-up on government services.' },
    { workshopId: 'ws-4', location: 'Ganeshpur temple hall (sample)', date: daysAgo(19), attendanceCount: 31, preScoreAvg: 36, postScoreAvg: 70, feedbackSummary: 'Many participants had received fake KYC messages.' },
    { workshopId: 'ws-5', location: 'Saket Colony (sample)', date: daysAgo(5), attendanceCount: 16, preScoreAvg: 44, postScoreAvg: 75, feedbackSummary: 'Hindi audio lessons were found helpful.' },
    { workshopId: 'ws-6', location: 'Civil Lines community hall (sample)', date: daysAgo(-6), attendanceCount: 0, preScoreAvg: null, postScoreAvg: null, feedbackSummary: '' },
    { workshopId: 'ws-7', location: 'Ramnagar senior citizens’ group (sample)', date: daysAgo(-13), attendanceCount: 0, preScoreAvg: null, postScoreAvg: null, feedbackSummary: '' },
  ];

  return { learnerIds: [...learnerIds, DEMO_LEARNER_ID], progress, quizResults, sessions, requests, contacts, volunteers, workshops, feedback: [] };
}

export class LocalStore implements DataStore {
  readonly kind = 'demo' as const;
  private db: DemoDB;
  private listeners = new Set<() => void>();

  constructor() {
    this.db = readStore<DemoDB | null>(KEY, null) ?? seed();
    this.persist(false);
  }

  private persist(notify = true) {
    writeStore(KEY, this.db);
    if (notify) this.listeners.forEach((l) => l());
  }

  subscribe(cb: () => void) {
    this.listeners.add(cb);
    return () => { this.listeners.delete(cb); };
  }

  async getProgress(userId: string) { return this.db.progress.filter((p) => p.userId === userId); }

  async saveProgress(p: LessonProgress) {
    const i = this.db.progress.findIndex((x) => x.userId === p.userId && x.lessonId === p.lessonId);
    // Learners cannot set the assessment themselves; keep the existing value.
    const existing = i >= 0 ? this.db.progress[i] : undefined;
    const next: LessonProgress = {
      ...p,
      practicalAssessmentStatus: existing?.practicalAssessmentStatus ?? 'not_assessed',
      assessedBy: existing?.assessedBy,
      assessedAt: existing?.assessedAt,
    };
    if (i >= 0) this.db.progress[i] = next; else this.db.progress.push(next);
    this.persist();
  }

  async addQuizResult(r: Omit<QuizResult, 'resultId'>) { this.db.quizResults.push({ ...r, resultId: uid('q') }); this.persist(); }
  async getQuizResults(userId: string) { return this.db.quizResults.filter((q) => q.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt)); }
  async logSession(userId: string, lessonId: string) { this.db.sessions.push({ userId, lessonId, createdAt: new Date().toISOString() }); this.persist(false); }

  async createHelpRequest(userId: string, req: NewHelpRequest, contact: RequestContact | null) {
    const now = new Date().toISOString();
    const requestId = uid('req-');
    this.db.requests.push({ ...req, requestId, userId, status: 'pending', assignedVolunteerId: null, notes: '', createdAt: now, updatedAt: now });
    if (contact) this.db.contacts[requestId] = contact;
    if (!this.db.learnerIds.includes(userId)) this.db.learnerIds.push(userId);
    this.persist();
    return requestId;
  }

  async listMyRequests(userId: string) { return this.db.requests.filter((r) => r.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt)); }
  async listRequests() { return [...this.db.requests].sort((a, b) => b.createdAt.localeCompare(a.createdAt)); }
  async getContact(requestId: string) { return this.db.contacts[requestId] ?? null; }

  async updateRequest(requestId: string, patch: Partial<Pick<HelpRequest, 'status' | 'assignedVolunteerId' | 'notes'>>) {
    const r = this.db.requests.find((x) => x.requestId === requestId);
    if (!r) throw new Error('not_found');
    Object.assign(r, patch, { updatedAt: new Date().toISOString() });
    for (const v of this.db.volunteers) v.assignedRequests = this.db.requests.filter((q) => q.assignedVolunteerId === v.volunteerId && q.status !== 'resolved').length;
    this.persist();
  }

  async recordAssessment(learnerId: string, lessonId: string, volunteerId: string) {
    const now = new Date().toISOString();
    const p = this.db.progress.find((x) => x.userId === learnerId && x.lessonId === lessonId);
    if (p) Object.assign(p, { practicalAssessmentStatus: 'demonstrated', assessedBy: volunteerId, assessedAt: now, updatedAt: now });
    else this.db.progress.push({ userId: learnerId, lessonId, completionStatus: 'not_started', quizScore: null, practiced: false, practicalAssessmentStatus: 'demonstrated', assessedBy: volunteerId, assessedAt: now, updatedAt: now });
    this.persist();
  }

  async listVolunteers() { return this.db.volunteers; }
  async listWorkshops() { return [...this.db.workshops].sort((a, b) => b.date.localeCompare(a.date)); }
  async addFeedback(f: Omit<Feedback, 'feedbackId' | 'createdAt'>) { this.db.feedback.push({ ...f, feedbackId: uid('fb-'), createdAt: new Date().toISOString() }); this.persist(); }

  async getAdminStats(opts: { sinceDays: number | null; category: string }) {
    return computeStats({ ...this.db, feedback: this.db.feedback }, opts);
  }

  async reset() { this.db = seed(); this.persist(); }
}
