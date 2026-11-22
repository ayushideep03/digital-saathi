import { isFirebaseConfigured } from '@/services/firebase/config';
import { LocalStore } from './localStore';
import type { DataStore } from './types';

/**
 * Firestore store that loads the Firebase SDK only when first used, so the
 * demo build (and the first page load) does not download Firebase.
 */
function lazyFirestoreStore(): DataStore {
  const listeners = new Set<() => void>();
  let real: Promise<DataStore> | null = null;
  const load = () => (real ??= import('./firestoreStore').then(({ FirestoreStore }) => {
    const s = new FirestoreStore();
    s.subscribe(() => listeners.forEach((l) => l()));
    return s;
  }));
  return new Proxy({ kind: 'firebase', subscribe: (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; } } as DataStore, {
    get(target, prop: string) {
      if (prop in target) return (target as unknown as Record<string, unknown>)[prop];
      if (prop === 'reset' || prop === 'then') return undefined;
      return async (...args: unknown[]) => {
        const s = (await load()) as unknown as Record<string, (...a: unknown[]) => unknown>;
        return s[prop](...args);
      };
    },
  });
}

/** Single data store for the app: Firestore when configured, otherwise demo data. */
export const store: DataStore = isFirebaseConfigured ? lazyFirestoreStore() : new LocalStore();
export const isDemoMode = store.kind === 'demo';
export type * from './types';
