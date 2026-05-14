import { create } from "zustand";
import type { User } from "firebase/auth";
import { isFirebaseConfigured, loadFirebase } from "@/lib/firebase";
import { setStorageMode, localStorageAdapter } from "@/lib/storage";
import { firestoreAdapter } from "@/lib/firestoreAdapter";

interface AuthState {
  user: User | null;
  loaded: boolean;
  loading: boolean;
  error: string | null;
  enabled: boolean;

  init: () => void;
  register: (email: string, password: string, displayName?: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  clearError: () => void;
}

let initialized = false;

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loaded: !isFirebaseConfigured, // jika tidak dikonfigurasi, anggap "loaded" agar UI tidak nge-block
  loading: false,
  error: null,
  enabled: isFirebaseConfigured,

  init() {
    if (initialized || !isFirebaseConfigured) return;
    initialized = true;
    void (async () => {
      const bundle = await loadFirebase();
      if (!bundle) {
        set({ loaded: true });
        return;
      }
      const { onAuthStateChanged } = await import("firebase/auth");
      onAuthStateChanged(bundle.auth, (user) => {
        set({ user, loaded: true });
        // Switch storage backend based on login state
        setStorageMode(user ? firestoreAdapter : localStorageAdapter);
      });
    })();
  },

  async register(email, password, displayName) {
    set({ loading: true, error: null });
    try {
      const bundle = await loadFirebase();
      if (!bundle) throw new Error("Firebase belum dikonfigurasi");
      const { createUserWithEmailAndPassword, updateProfile } = await import("firebase/auth");
      const cred = await createUserWithEmailAndPassword(bundle.auth, email, password);
      if (displayName) {
        await updateProfile(cred.user, { displayName });
      }
      set({ loading: false });
    } catch (e) {
      set({ loading: false, error: friendly(e) });
      throw e;
    }
  },

  async login(email, password) {
    set({ loading: true, error: null });
    try {
      const bundle = await loadFirebase();
      if (!bundle) throw new Error("Firebase belum dikonfigurasi");
      const { signInWithEmailAndPassword } = await import("firebase/auth");
      await signInWithEmailAndPassword(bundle.auth, email, password);
      set({ loading: false });
    } catch (e) {
      set({ loading: false, error: friendly(e) });
      throw e;
    }
  },

  async logout() {
    const bundle = await loadFirebase();
    if (!bundle) return;
    const { signOut } = await import("firebase/auth");
    await signOut(bundle.auth);
  },

  async resetPassword(email) {
    set({ loading: true, error: null });
    try {
      const bundle = await loadFirebase();
      if (!bundle) throw new Error("Firebase belum dikonfigurasi");
      const { sendPasswordResetEmail } = await import("firebase/auth");
      await sendPasswordResetEmail(bundle.auth, email);
      set({ loading: false });
    } catch (e) {
      set({ loading: false, error: friendly(e) });
      throw e;
    }
  },

  clearError() {
    set({ error: null });
  },
}));

function friendly(e: unknown): string {
  const msg = (e as { code?: string; message?: string })?.code ?? (e as Error)?.message ?? "Terjadi kesalahan";
  switch (msg) {
    case "auth/email-already-in-use":
      return "Email sudah terdaftar.";
    case "auth/invalid-email":
      return "Format email tidak valid.";
    case "auth/weak-password":
      return "Password minimal 6 karakter.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Email atau password salah.";
    case "auth/network-request-failed":
      return "Jaringan bermasalah. Coba lagi.";
    case "auth/too-many-requests":
      return "Terlalu banyak percobaan. Tunggu sebentar.";
    case "auth/configuration-not-found":
    case "auth/operation-not-allowed":
      return "Metode Email/Password belum diaktifkan di Firebase Console. Buka Authentication → Sign-in method → Enable Email/Password.";
    case "auth/api-key-not-valid":
    case "auth/invalid-api-key":
      return "API Key Firebase tidak valid. Periksa file .env.local.";
    case "auth/missing-email":
      return "Email harus diisi.";
    default:
      return msg;
  }
}
