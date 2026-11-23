/**
 * Firestore implementation of DataStore. Access control is enforced
 * server-side by firestore.rules (role-based); the client only asks.
 */
import {
  addDoc, collection, doc, getDoc, getDocs, query, runTransaction, serverTimestamp, setDoc, updateDoc, where, writeBatch, type Firestore,
} from 'firebase/firestore';
import { getFirebase } from '@/services/firebase/client';
import { computeStats } from './stats';
import type {
  DataStore, Feedback, ProgressPatch, ProgressOptions, LearningPlan, HelpRequest, LessonProgress, NewHelpRequest, QuizResult, RequestContact, Volunteer, Workshop,
} from './types';

const now = () => new Date().toISOString();

export class FirestoreStore implements DataStore {
  readonly kind = 'firebase' as const;
  private listeners = new Set<() => void>();
  private get db(): Firestore { return getFirebase().db; }

  subscribe(cb: () => void) { this.listeners.add(cb); return () => { this.listeners.delete(cb); }; }
  private changed() { this.listeners.forEach((l) => l()); }

  async getProgress(userId: string) {
    const snap = await getDocs(query(collection(this.db, 'learningProgress'), where('userId', '==', userId)));
    return snap.docs.map((d) => d.data() as LessonProgress);
  }

  async updateProgress(userId: string, lessonId: string, patch: ProgressPatch, opts: ProgressOptions = {}) {
    const ref = doc(this.db, 'learningProgress', `${userId}_${lessonId}`);
    const clean = Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== undefined));
    // A transaction, so two quick updates (e.g. on a slow network) never undo each other.
    await runTransaction(this.db, async (tx) => {
      const existing = await tx.get(ref);
      const updatedAt = now();
      // Only the changed fields are written; assessment fields are never written by the learner.
      if (existing.exists()) {
        const start = opts.startLesson && existing.data().completionStatus === 'not_started' ? { completionStatus: 'in_progress' } : {};
        tx.update(ref, { ...clean, ...start, updatedAt });
      } else {
        tx.set(ref, {
          userId, lessonId, completionStatus: 'in_progress', quizScore: null, practiced: false,
          practicalAssessmentStatus: 'not_assessed', ...opts.onCreate, ...clean, updatedAt,
        });
      }
    });
    this.changed();
  }

  async addQuizResult(r: Omit<QuizResult, 'resultId'>) {
    const ref = doc(collection(this.db, 'quizResults'));
    await setDoc(ref, { ...r, resultId: ref.id });
    this.changed();
  }

  async getQuizResults(userId: string) {
    const snap = await getDocs(query(collection(this.db, 'quizResults'), where('userId', '==', userId)));
    return snap.docs.map((d) => d.data() as QuizResult).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async logSession(userId: string, lessonId: string) {
    await addDoc(collection(this.db, 'learningSessions'), { userId, lessonId, createdAt: now() });
  }

  async createHelpRequest(userId: string, req: NewHelpRequest, contact: RequestContact | null) {
    const ref = doc(collection(this.db, 'helpRequests'));
    const batch = writeBatch(this.db);
    const t = now();
    const data: HelpRequest = { ...req, requestId: ref.id, userId, status: 'pending', assignedVolunteerId: null, notes: '', createdAt: t, updatedAt: t };
    batch.set(ref, Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined)));
    // Contact details live in a restricted sub-document, only with consent.
    if (contact) batch.set(doc(this.db, 'helpRequests', ref.id, 'private', 'contact'), { ...contact, serverTime: serverTimestamp() });
    await batch.commit();
    this.changed();
    return ref.id;
  }

  async listMyRequests(userId: string) {
    const snap = await getDocs(query(collection(this.db, 'helpRequests'), where('userId', '==', userId)));
    return snap.docs.map((d) => d.data() as HelpRequest).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async listRequests() {
    const snap = await getDocs(collection(this.db, 'helpRequests'));
    return snap.docs.map((d) => d.data() as HelpRequest).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async getContact(requestId: string) {
    try {
      const snap = await getDoc(doc(this.db, 'helpRequests', requestId, 'private', 'contact'));
      if (!snap.exists()) return null;
      const { firstName, phone, consentAt } = snap.data() as RequestContact;
      return { firstName, phone, consentAt };
    } catch {
      return null; // permission denied: not assigned to this volunteer
    }
  }

  async updateRequest(requestId: string, patch: Partial<Pick<HelpRequest, 'status' | 'assignedVolunteerId' | 'notes'>>) {
    await updateDoc(doc(this.db, 'helpRequests', requestId), { ...patch, updatedAt: now() });
    this.changed();
  }

  async recordAssessment(learnerId: string, lessonId: string, volunteerId: string) {
    const ref = doc(this.db, 'learningProgress', `${learnerId}_${lessonId}`);
    const t = now();
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, { practicalAssessmentStatus: 'demonstrated', assessedBy: volunteerId, assessedAt: t });
    } else {
      await setDoc(ref, {
        userId: learnerId, lessonId, completionStatus: 'not_started', quizScore: null, practiced: false,
        practicalAssessmentStatus: 'demonstrated', assessedBy: volunteerId, assessedAt: t, updatedAt: t,
      });
    }
    this.changed();
  }

  async listVolunteers() {
    const snap = await getDocs(collection(this.db, 'volunteers'));
    return snap.docs.map((d) => ({ ...(d.data() as Volunteer), volunteerId: d.id }));
  }

  async listWorkshops() {
    const snap = await getDocs(collection(this.db, 'workshops'));
    return snap.docs.map((d) => ({ ...(d.data() as Workshop), workshopId: d.id })).sort((a, b) => b.date.localeCompare(a.date));
  }

  async addFeedback(f: Omit<Feedback, 'feedbackId' | 'createdAt'>) {
    await addDoc(collection(this.db, 'feedback'), { ...f, createdAt: now() });
  }

  /** The plan lives on the learner's own user document (rules allow them to update it). */
  async getLearningPlan(userId: string) {
    const snap = await getDoc(doc(this.db, 'users', userId));
    return (snap.exists() ? (snap.data().learningPlan as LearningPlan | undefined) : undefined) ?? null;
  }

  async saveLearningPlan(userId: string, plan: LearningPlan) {
    await setDoc(doc(this.db, 'users', userId), { learningPlan: plan }, { merge: true });
    this.changed();
  }

  /** Admin only. Computed client-side; for large programmes move this to a scheduled Cloud Function. */
  async getAdminStats(opts: { sinceDays: number | null; category: string }) {
    const [users, volunteers, sessions, progress, requests, workshops] = await Promise.all([
      getDocs(query(collection(this.db, 'users'), where('role', '==', 'learner'))),
      this.listVolunteers(),
      getDocs(collection(this.db, 'learningSessions')),
      getDocs(collection(this.db, 'learningProgress')),
      this.listRequests(),
      this.listWorkshops(),
    ]);
    return computeStats({
      learnerIds: users.docs.map((d) => d.id),
      volunteers,
      sessions: sessions.docs.map((d) => d.data() as { userId: string; createdAt: string; lessonId?: string }),
      progress: progress.docs.map((d) => d.data() as LessonProgress),
      requests,
      workshops,
    }, opts);
  }
}
