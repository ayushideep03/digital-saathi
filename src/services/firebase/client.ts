import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

export function getFirebase() {
  if (!app) {
    app = initializeApp(firebaseConfig as Record<string, string>);
    auth = getAuth(app);
    // Persistent cache lets learners see their progress while offline.
    db = initializeFirestore(app, { localCache: persistentLocalCache() });
  }
  return { app: app!, auth: auth!, db: db! };
}
