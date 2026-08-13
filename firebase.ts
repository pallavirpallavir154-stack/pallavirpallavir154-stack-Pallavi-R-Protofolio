/// <reference types="vite/client" />
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import firebaseAppletConfig from '../../firebase-applet-config.json';

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

try {
  const firebaseConfig = (window as any).__FIREBASE_CONFIG__ || firebaseAppletConfig;

  if (firebaseConfig && firebaseConfig.apiKey && firebaseConfig.projectId) {
    app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    const dbId = firebaseConfig.firestoreDatabaseId;
    if (dbId) {
      db = getFirestore(app, dbId);
    } else {
      db = getFirestore(app);
    }
    storage = getStorage(app);
    console.log('Firebase initialized successfully for project:', firebaseConfig.projectId);
  } else {
    console.warn('Firebase config missing or incomplete.');
  }
} catch (err) {
  console.warn('Firebase setup deferred or config unavailable:', err);
}

export const googleProvider = new GoogleAuthProvider();
export { app, auth, db, storage };
export const isFirebaseConfigured = () => !!(app && auth);
