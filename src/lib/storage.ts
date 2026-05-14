import type { AgeGroup, GameId, GameProgress, KidProfile, KidProgressData } from "@/types";

const PROFILES_KEY = "kidzzone:profiles";
const ACTIVE_KEY = "kidzzone:activeKidId";
const PROGRESS_KEY = (kidId: string) => `kidzzone:progress:${kidId}`;

export interface StorageAdapter {
  listProfiles(): Promise<KidProfile[]>;
  createProfile(name: string, avatar: string, ageGroup: AgeGroup): Promise<KidProfile>;
  updateProfile(id: string, patch: Partial<Pick<KidProfile, "name" | "avatar" | "ageGroup">>): Promise<KidProfile>;
  deleteProfile(id: string): Promise<void>;
  getActiveKidId(): Promise<string | null>;
  setActiveKidId(id: string | null): Promise<void>;
  getProgress(kidId: string): Promise<KidProgressData>;
  saveGameResult(
    kidId: string,
    gameId: GameId,
    result: { stars: number; score: number }
  ): Promise<KidProgressData>;
  awardBadge(kidId: string, code: string): Promise<KidProgressData>;
}

function emptyProgress(): KidProgressData {
  return { games: {} as Record<GameId, GameProgress>, badges: [] };
}

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

function uid() {
  return `k_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export const localStorageAdapter: StorageAdapter = {
  async listProfiles() {
    const raw = readJSON<KidProfile[]>(PROFILES_KEY, []);
    // Migrate old profiles without ageGroup
    let changed = false;
    const profiles = raw.map((p) => {
      if (!p.ageGroup) {
        changed = true;
        return { ...p, ageGroup: "tk" as AgeGroup };
      }
      return p;
    });
    if (changed) writeJSON(PROFILES_KEY, profiles);
    return profiles;
  },
  async createProfile(name, avatar, ageGroup) {
    const profiles = readJSON<KidProfile[]>(PROFILES_KEY, []);
    const profile: KidProfile = {
      id: uid(),
      name: name.trim().slice(0, 24) || "Anak",
      avatar,
      ageGroup,
      createdAt: Date.now(),
    };
    profiles.push(profile);
    writeJSON(PROFILES_KEY, profiles);
    writeJSON(PROGRESS_KEY(profile.id), emptyProgress());
    return profile;
  },
  async updateProfile(id, patch) {
    const profiles = readJSON<KidProfile[]>(PROFILES_KEY, []);
    const idx = profiles.findIndex((p) => p.id === id);
    if (idx < 0) throw new Error("Profil tidak ditemukan");
    profiles[idx] = { ...profiles[idx], ...patch };
    writeJSON(PROFILES_KEY, profiles);
    return profiles[idx];
  },
  async deleteProfile(id) {
    const profiles = readJSON<KidProfile[]>(PROFILES_KEY, []).filter(
      (p) => p.id !== id
    );
    writeJSON(PROFILES_KEY, profiles);
    localStorage.removeItem(PROGRESS_KEY(id));
    const active = readJSON<string | null>(ACTIVE_KEY, null);
    if (active === id) writeJSON(ACTIVE_KEY, null);
  },
  async getActiveKidId() {
    return readJSON<string | null>(ACTIVE_KEY, null);
  },
  async setActiveKidId(id) {
    writeJSON(ACTIVE_KEY, id);
  },
  async getProgress(kidId) {
    return readJSON<KidProgressData>(PROGRESS_KEY(kidId), emptyProgress());
  },
  async saveGameResult(kidId, gameId, result) {
    const data = readJSON<KidProgressData>(PROGRESS_KEY(kidId), emptyProgress());
    const prev = data.games[gameId];
    const next: GameProgress = {
      stars: Math.max(prev?.stars ?? 0, result.stars),
      bestScore: Math.max(prev?.bestScore ?? 0, result.score),
      timesPlayed: (prev?.timesPlayed ?? 0) + 1,
      lastPlayedAt: Date.now(),
    };
    data.games[gameId] = next;
    writeJSON(PROGRESS_KEY(kidId), data);
    return data;
  },
  async awardBadge(kidId, code) {
    const data = readJSON<KidProgressData>(PROGRESS_KEY(kidId), emptyProgress());
    if (!data.badges.find((b) => b.code === code)) {
      data.badges.push({ code, earnedAt: Date.now() });
      writeJSON(PROGRESS_KEY(kidId), data);
    }
    return data;
  },
};

/**
 * Hybrid adapter — saat orang tua login, pakai Firestore. Kalau belum login,
 * pakai localStorage agar anak tetap bisa main offline.
 *
 * Implementasi adapter aktif diatur via setStorageMode() yang dipanggil oleh
 * useAuth observer.
 */

let activeAdapter: StorageAdapter = localStorageAdapter;
const subscribers = new Set<() => void>();

export function setStorageMode(adapter: StorageAdapter) {
  activeAdapter = adapter;
  subscribers.forEach((cb) => cb());
}

export function onStorageModeChange(cb: () => void): () => void {
  subscribers.add(cb);
  return () => {
    subscribers.delete(cb);
  };
}

export const storage: StorageAdapter = {
  listProfiles: () => activeAdapter.listProfiles(),
  createProfile: (n, a, ag) => activeAdapter.createProfile(n, a, ag),
  updateProfile: (i, p) => activeAdapter.updateProfile(i, p),
  deleteProfile: (i) => activeAdapter.deleteProfile(i),
  getActiveKidId: () => activeAdapter.getActiveKidId(),
  setActiveKidId: (i) => activeAdapter.setActiveKidId(i),
  getProgress: (k) => activeAdapter.getProgress(k),
  saveGameResult: (k, g, r) => activeAdapter.saveGameResult(k, g, r),
  awardBadge: (k, c) => activeAdapter.awardBadge(k, c),
};
