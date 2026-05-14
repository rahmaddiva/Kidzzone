import { create } from "zustand";
import type { AgeGroup, GameId, KidProfile, KidProgressData } from "@/types";
import { storage, onStorageModeChange } from "@/lib/storage";
import { findNewBadges, type BadgeDef } from "@/data/badges";

interface KidState {
  profiles: KidProfile[];
  activeKid: KidProfile | null;
  progress: KidProgressData | null;
  loaded: boolean;
  pendingBadges: BadgeDef[]; // badge yang baru saja didapat (untuk modal)

  bootstrap: () => Promise<void>;
  refreshProfiles: () => Promise<void>;
  selectKid: (id: string | null) => Promise<void>;
  addProfile: (name: string, avatar: string, ageGroup: AgeGroup) => Promise<KidProfile>;
  updateProfile: (id: string, patch: Partial<Pick<KidProfile, "name" | "avatar" | "ageGroup">>) => Promise<void>;
  removeProfile: (id: string) => Promise<void>;
  recordGame: (gameId: GameId, stars: number, score: number) => Promise<void>;
  awardBadge: (code: string) => Promise<void>;
  clearPendingBadges: () => void;
}

export const useKidStore = create<KidState>((set, get) => ({
  profiles: [],
  activeKid: null,
  progress: null,
  loaded: false,
  pendingBadges: [],

  async bootstrap() {
    try {
      const profiles = await storage.listProfiles();
      const activeId = await storage.getActiveKidId();
      const activeKid = profiles.find((p) => p.id === activeId) ?? null;
      const progress = activeKid ? await storage.getProgress(activeKid.id) : null;
      set({ profiles, activeKid, progress, loaded: true });
    } catch {
      set({ profiles: [], activeKid: null, progress: null, loaded: true });
    }
  },

  async refreshProfiles() {
    try {
      const profiles = await storage.listProfiles();
      set({ profiles });
    } catch {
      // ignore
    }
  },

  async selectKid(id) {
    await storage.setActiveKidId(id);
    if (!id) {
      set({ activeKid: null, progress: null });
      return;
    }
    const profiles = await storage.listProfiles();
    const activeKid = profiles.find((p) => p.id === id) ?? null;
    const progress = activeKid ? await storage.getProgress(activeKid.id) : null;
    set({ profiles, activeKid, progress });
  },

  async addProfile(name, avatar, ageGroup) {
    const profile = await storage.createProfile(name, avatar, ageGroup);
    const profiles = await storage.listProfiles();
    set({ profiles });
    return profile;
  },

  async updateProfile(id, patch) {
    await storage.updateProfile(id, patch);
    const profiles = await storage.listProfiles();
    const { activeKid } = get();
    const newActive = activeKid?.id === id ? profiles.find((p) => p.id === id) ?? null : activeKid;
    set({ profiles, activeKid: newActive });
  },

  async removeProfile(id) {
    await storage.deleteProfile(id);
    const profiles = await storage.listProfiles();
    const { activeKid } = get();
    if (activeKid?.id === id) {
      set({ profiles, activeKid: null, progress: null });
    } else {
      set({ profiles });
    }
  },

  async recordGame(gameId, stars, score) {
    const { activeKid } = get();
    if (!activeKid) return;
    let progress = await storage.saveGameResult(activeKid.id, gameId, {
      stars,
      score,
    });

    // Auto-award badges
    const newOnes = findNewBadges(progress);
    for (const b of newOnes) {
      progress = await storage.awardBadge(activeKid.id, b.code);
    }
    set({ progress, pendingBadges: newOnes });
  },

  async awardBadge(code) {
    const { activeKid } = get();
    if (!activeKid) return;
    const progress = await storage.awardBadge(activeKid.id, code);
    set({ progress });
  },

  clearPendingBadges() {
    set({ pendingBadges: [] });
  },
}));

// Refresh profiles & progress when storage backend swaps (login/logout).
onStorageModeChange(() => {
  void useKidStore.getState().bootstrap();
});
