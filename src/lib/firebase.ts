// Lazy-load Firebase modules — hanya dimuat saat fitur Firebase dibutuhkan.
//
// Ini memangkas bundle awal ~110 kB gzip untuk pengguna yang main offline
// tanpa login. Modul Firebase baru di-fetch saat fungsi-fungsi di sini dipanggil
// (misal: orang tua membuka halaman login).

import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(config.apiKey && config.projectId);

interface FirebaseBundle {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
}

let bundlePromise: Promise<FirebaseBundle | null> | null = null;

/**
 * Returns cached Firebase bundle, or initializes it on first call.
 * Returns null if Firebase is not configured.
 */
export function loadFirebase(): Promise<FirebaseBundle | null> {
  if (!isFirebaseConfigured) return Promise.resolve(null);
  if (!bundlePromise) {
    bundlePromise = (async () => {
      const [{ initializeApp }, { getAuth }, { getFirestore }] = await Promise.all([
        import("firebase/app"),
        import("firebase/auth"),
        import("firebase/firestore"),
      ]);
      const app = initializeApp(config);
      const auth = getAuth(app);
      const db = getFirestore(app);

      // Analytics best-effort — tidak menahan auth
      void (async () => {
        try {
          const { isSupported, getAnalytics } = await import("firebase/analytics");
          if (await isSupported()) getAnalytics(app);
        } catch {
          // ignore
        }
      })();

      return { app, auth, db };
    })();
  }
  return bundlePromise;
}

export async function getFirebaseAuth(): Promise<Auth | null> {
  const b = await loadFirebase();
  return b?.auth ?? null;
}

export async function getFirebaseDb(): Promise<Firestore | null> {
  const b = await loadFirebase();
  return b?.db ?? null;
}
