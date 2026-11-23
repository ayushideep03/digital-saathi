import { reloadTo } from '@/lib/relock';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { isFirebaseConfigured } from '@/services/firebase/config';
import { DEMO_ADMIN_ID, DEMO_LEARNER_ID, DEMO_VOLUNTEER_ID } from '@/services/data/localStore';
import type { Role } from '@/services/data/types';
import { readStore, writeStore } from '@/lib/utils';

interface AuthValue {
  ready: boolean;
  userId: string | null;
  role: Role;
  displayName: string | null;
  isDemo: boolean;
  /** Demo only: switch the role used to view the app. */
  setDemoRole: (r: Role) => void;
  signInStaff: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthValue | null>(null);
const DEMO_IDS: Record<Role, string> = { learner: DEMO_LEARNER_ID, volunteer: DEMO_VOLUNTEER_ID, admin: DEMO_ADMIN_ID };

function DemoAuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>(() => readStore<Role>('ds.demoRole', 'learner'));
  const setDemoRole = useCallback((r: Role) => { setRole(r); writeStore('ds.demoRole', r); }, []);
  const value = useMemo<AuthValue>(() => ({
    ready: true,
    userId: DEMO_IDS[role],
    role,
    displayName: role === 'volunteer' ? 'Aarav S. (demo)' : role === 'admin' ? 'Programme admin (demo)' : null,
    isDemo: true,
    setDemoRole,
    signInStaff: async () => { throw new Error('demo'); },
    signOut: async () => setDemoRole('learner'),
  }), [role, setDemoRole]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/**
 * Firebase mode: learners are signed in anonymously (no personal data needed).
 * Volunteers and admins sign in with email/password; their role is read from
 * users/{uid}.role, which only an admin can set (see firestore.rules).
 */
function FirebaseAuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ ready: boolean; userId: string | null; role: Role; displayName: string | null }>({ ready: false, userId: null, role: 'learner', displayName: null });

  useEffect(() => {
    let unsub = () => {};
    let cancelled = false;
    (async () => {
      const [{ getFirebase }, authMod, fs] = await Promise.all([
        import('@/services/firebase/client'), import('firebase/auth'), import('firebase/firestore'),
      ]);
      // The effect may have been cleaned up while loading (StrictMode): don't add a second listener.
      if (cancelled) return;
      const { auth, db } = getFirebase();
      unsub = authMod.onAuthStateChanged(auth, async (user) => {
        if (!user) {
          // Signed out: drop any staff role immediately, then continue as an anonymous learner.
          setState({ ready: false, userId: null, role: 'learner', displayName: null });
          try { await authMod.signInAnonymously(auth); } catch { setState({ ready: true, userId: null, role: 'learner', displayName: null }); }
          return;
        }
        const ref = fs.doc(db, 'users', user.uid);
        let role: Role = 'learner';
        try {
          const snap = await fs.getDoc(ref);
          if (snap.exists()) role = (snap.data().role as Role) ?? 'learner';
          else await fs.setDoc(ref, { userId: user.uid, role: 'learner', preferredLanguage: 'en', accessibilityPreferences: {}, createdAt: new Date().toISOString() });
        } catch { /* offline: keep learner role */ }
        setState({ ready: true, userId: user.uid, role, displayName: user.email });
      });
    })();
    return () => { cancelled = true; unsub(); };
  }, []);

  const value = useMemo<AuthValue>(() => ({
    ...state,
    isDemo: false,
    setDemoRole: () => {},
    signInStaff: async (email, password) => {
      const [{ getFirebase }, authMod] = await Promise.all([import('@/services/firebase/client'), import('firebase/auth')]);
      await authMod.signInWithEmailAndPassword(getFirebase().auth, email, password);
    },
    signOut: async () => {
      const [{ getFirebase }, authMod] = await Promise.all([import('@/services/firebase/client'), import('firebase/auth')]);
      await authMod.signOut(getFirebase().auth);
      reloadTo('/'); // full load: the site password is asked again after signing out
    },
  }), [state]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  return isFirebaseConfigured ? <FirebaseAuthProvider>{children}</FirebaseAuthProvider> : <DemoAuthProvider>{children}</DemoAuthProvider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
