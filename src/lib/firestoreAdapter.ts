import type { AgeGroup, GameId, GameProgress, KidProfile, KidProgressData } from "@/types";
import type { StorageAdapter } from "./storage";
import { getFirebaseAuth, getFirebaseDb } from "./firebase";
import type { Timestamp } from "firebase/firestore";

const ACTIVE_KEY = "kidzzone:activeKidId";

function uid() {
  return `k_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

async function requireUser() {
  const auth = await getFirebaseAuth();
  const u = auth?.currentUser;
  if (!u) throw new Error("Belum login orang tua");
  return u;
}

function tsToMs(t: unknown): number {
  if (!t) return 0;
  if (typeof t === "number") return t;
  const ts = t as Timestamp;
  if (ts && typeof ts.toMillis === "function") return ts.toMillis();
  return 0;
}

async function ensureParentDoc(parentId: string, email: string | null) {
  const db = await getFirebaseDb();
  if (!db) return;
  const { doc, getDoc, setDoc, serverTimestamp } = await import("firebase/firestore");
  const ref = doc(db, "parents", parentId);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      email: email ?? "",
      createdAt: serverTimestamp(),
    });
  }
}

export const firestoreAdapter: StorageAdapter = {
  async listProfiles() {
    const db = await getFirebaseDb();
    if (!db) return [];
    const u = await requireUser();
    await ensureParentDoc(u.uid, u.email);
    const { collection, getDocs } = await import("firebase/firestore");
    const snap = await getDocs(collection(db, "parents", u.uid, "kids"));
    const list: KidProfile[] = [];
    snap.forEach((d) => {
      const data = d.data();
      list.push({
        id: d.id,
        name: String(data.name ?? "Anak"),
        avatar: String(data.avatar ?? "🦊"),
        ageGroup: (data.ageGroup as AgeGroup) ?? "tk",
        createdAt: tsToMs(data.createdAt),
      });
    });
    list.sort((a, b) => a.createdAt - b.createdAt);
    return list;
  },

  async createProfile(name, avatar, ageGroup) {
    const db = await getFirebaseDb();
    if (!db) throw new Error("Firestore tidak siap");
    const u = await requireUser();
    await ensureParentDoc(u.uid, u.email);
    const { doc, setDoc, serverTimestamp } = await import("firebase/firestore");
    const id = uid();
    const profile: KidProfile = {
      id,
      name: name.trim().slice(0, 24) || "Anak",
      avatar,
      ageGroup,
      createdAt: Date.now(),
    };
    await setDoc(doc(db, "parents", u.uid, "kids", id), {
      name: profile.name,
      avatar: profile.avatar,
      ageGroup: profile.ageGroup,
      createdAt: serverTimestamp(),
    });
    return profile;
  },

  async updateProfile(id, patch) {
    const db = await getFirebaseDb();
    if (!db) throw new Error("Firestore tidak siap");
    const u = await requireUser();
    const { doc, getDoc, updateDoc } = await import("firebase/firestore");
    const ref = doc(db, "parents", u.uid, "kids", id);
    await updateDoc(ref, patch);
    const snap = await getDoc(ref);
    const data = snap.data() ?? {};
    return {
      id,
      name: String(data.name ?? "Anak"),
      avatar: String(data.avatar ?? "🦊"),
      ageGroup: (data.ageGroup as AgeGroup) ?? "tk",
      createdAt: tsToMs(data.createdAt),
    };
  },

  async deleteProfile(id) {
    const db = await getFirebaseDb();
    if (!db) return;
    const u = await requireUser();
    const { collection, doc, getDocs, deleteDoc } = await import("firebase/firestore");
    const progSnap = await getDocs(collection(db, "parents", u.uid, "kids", id, "progress"));
    await Promise.all(progSnap.docs.map((d) => deleteDoc(d.ref)));
    const badgeSnap = await getDocs(collection(db, "parents", u.uid, "kids", id, "badges"));
    await Promise.all(badgeSnap.docs.map((d) => deleteDoc(d.ref)));
    await deleteDoc(doc(db, "parents", u.uid, "kids", id));
    try {
      const cur = localStorage.getItem(ACTIVE_KEY);
      if (cur && JSON.parse(cur) === id) localStorage.setItem(ACTIVE_KEY, "null");
    } catch {
      // ignore
    }
  },

  async getActiveKidId() {
    try {
      const v = localStorage.getItem(ACTIVE_KEY);
      if (!v) return null;
      return JSON.parse(v);
    } catch {
      return null;
    }
  },

  async setActiveKidId(id) {
    localStorage.setItem(ACTIVE_KEY, JSON.stringify(id));
  },

  async getProgress(kidId) {
    const db = await getFirebaseDb();
    if (!db) return { games: {} as Record<GameId, GameProgress>, badges: [] };
    const u = await requireUser();
    const { collection, getDocs } = await import("firebase/firestore");

    const games: Record<string, GameProgress> = {};
    const progSnap = await getDocs(
      collection(db, "parents", u.uid, "kids", kidId, "progress")
    );
    progSnap.forEach((d) => {
      const data = d.data();
      games[d.id] = {
        stars: Number(data.stars ?? 0),
        bestScore: Number(data.bestScore ?? 0),
        timesPlayed: Number(data.timesPlayed ?? 0),
        lastPlayedAt: tsToMs(data.lastPlayedAt),
      };
    });

    const badges: { code: string; earnedAt: number }[] = [];
    const badgeSnap = await getDocs(
      collection(db, "parents", u.uid, "kids", kidId, "badges")
    );
    badgeSnap.forEach((d) => {
      const data = d.data();
      badges.push({
        code: String(data.code ?? d.id),
        earnedAt: tsToMs(data.earnedAt),
      });
    });

    return { games: games as Record<GameId, GameProgress>, badges };
  },

  async saveGameResult(kidId, gameId, result) {
    const db = await getFirebaseDb();
    if (!db) throw new Error("Firestore tidak siap");
    const u = await requireUser();
    const { doc, getDoc, setDoc, serverTimestamp } = await import("firebase/firestore");
    const ref = doc(db, "parents", u.uid, "kids", kidId, "progress", gameId);
    const cur = await getDoc(ref);
    const prev = cur.exists() ? cur.data() : {};
    const next = {
      stars: Math.max(Number(prev.stars ?? 0), result.stars),
      bestScore: Math.max(Number(prev.bestScore ?? 0), result.score),
      timesPlayed: Number(prev.timesPlayed ?? 0) + 1,
      lastPlayedAt: serverTimestamp(),
    };
    await setDoc(ref, next, { merge: true });
    return await firestoreAdapter.getProgress(kidId);
  },

  async awardBadge(kidId, code) {
    const db = await getFirebaseDb();
    if (!db) throw new Error("Firestore tidak siap");
    const u = await requireUser();
    const { doc, getDoc, setDoc, serverTimestamp } = await import("firebase/firestore");
    const ref = doc(db, "parents", u.uid, "kids", kidId, "badges", code);
    const cur = await getDoc(ref);
    if (!cur.exists()) {
      await setDoc(ref, {
        code,
        earnedAt: serverTimestamp(),
      });
    }
    return await firestoreAdapter.getProgress(kidId);
  },
};
