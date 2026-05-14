import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import clsx from "clsx";
import { TopBar } from "@/components/layout/TopBar";
import { BigButton } from "@/components/ui/BigButton";
import { Modal } from "@/components/ui/Modal";
import { Stars } from "@/components/ui/Stars";
import { FeedbackButton } from "@/components/feedback/FeedbackButton";
import { useAuthStore } from "@/store/authStore";
import { useKidStore } from "@/store/kidStore";
import { storage } from "@/lib/storage";
import { ALL_GAMES, ISLANDS, islandsForAge } from "@/data/islands";
import { BADGES, type BadgeDef } from "@/data/badges";
import type { AgeGroup, KidProfile, KidProgressData } from "@/types";

const AGE_LABELS: Record<AgeGroup, { label: string; sub: string; emoji: string }> = {
  tk: { label: "TK", sub: "4-6 tahun", emoji: "🧸" },
  "sd-awal": { label: "SD Awal", sub: "7-9 tahun", emoji: "🎒" },
  "sd-akhir": { label: "SD Akhir", sub: "10-12 tahun", emoji: "📚" },
};

export function ParentDashboard() {
  const nav = useNavigate();
  const user = useAuthStore((s) => s.user);
  const enabled = useAuthStore((s) => s.enabled);
  const loaded = useAuthStore((s) => s.loaded);
  const logout = useAuthStore((s) => s.logout);

  const profiles = useKidStore((s) => s.profiles);
  const removeProfile = useKidStore((s) => s.removeProfile);
  const updateProfile = useKidStore((s) => s.updateProfile);
  const refreshProfiles = useKidStore((s) => s.refreshProfiles);

  const [progressByKid, setProgressByKid] = useState<Record<string, KidProgressData>>({});
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [editing, setEditing] = useState<KidProfile | null>(null);

  useEffect(() => {
    if (!loaded) return;
    if (enabled && !user) {
      nav("/orangtua/masuk", { replace: true });
    }
  }, [loaded, enabled, user, nav]);

  useEffect(() => {
    void refreshProfiles();
  }, [refreshProfiles]);

  useEffect(() => {
    let active = true;
    (async () => {
      const result: Record<string, KidProgressData> = {};
      for (const p of profiles) {
        try {
          result[p.id] = await storage.getProgress(p.id);
        } catch {
          // ignore
        }
      }
      if (active) setProgressByKid(result);
    })();
    return () => {
      active = false;
    };
  }, [profiles]);

  return (
    <div className="min-h-screen kz-grass">
      <TopBar showBack backTo="/" title="Dashboard Orang Tua" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Account card */}
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white border-4 border-bark/15 rounded-3xl shadow-chunky p-5 flex items-center justify-between gap-3 flex-wrap"
        >
          <div>
            <div className="text-sm font-bold text-stone-500">Akun</div>
            <div className="font-display text-xl text-bark">
              {user?.displayName || user?.email || "Tanpa Akun"}
            </div>
            {user?.email && (
              <div className="text-sm text-stone-600">{user.email}</div>
            )}
            {!user && (
              <div className="text-sm text-stone-600">
                Belum login. Progres tersimpan di perangkat ini saja.
              </div>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            {!user && enabled && (
              <BigButton size="sm" variant="primary" onClick={() => nav("/orangtua/masuk")}>
                Masuk
              </BigButton>
            )}
            {user && (
              <BigButton size="sm" variant="ghost" onClick={() => logout()}>
                Keluar
              </BigButton>
            )}
          </div>
        </motion.div>

        {/* Children */}
        <section>
          <h2 className="font-display text-2xl text-bark mb-3">Profil Anak</h2>
          {profiles.length === 0 ? (
            <div className="bg-white border-4 border-dashed border-bark/20 rounded-3xl p-6 text-center">
              <div className="text-5xl">👶</div>
              <p className="mt-2 font-semibold text-stone-600">
                Belum ada profil anak. Tambahkan satu untuk mulai bermain.
              </p>
              <div className="mt-3">
                <BigButton size="md" variant="primary" onClick={() => nav("/profil")}>
                  Tambah Profil
                </BigButton>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profiles.map((p) => (
                <KidCard
                  key={p.id}
                  profile={p}
                  progress={progressByKid[p.id]}
                  onDelete={() => setConfirmDelete(p.id)}
                  onEdit={() => setEditing(p)}
                />
              ))}
              <button
                onClick={() => nav("/profil")}
                className="kz-no-select bg-sun/20 border-4 border-dashed border-bark/30 rounded-3xl p-6 flex flex-col items-center justify-center gap-2 hover:bg-sun/30 min-h-[160px]"
              >
                <div className="text-5xl">➕</div>
                <div className="font-display text-lg text-bark">Tambah Anak</div>
              </button>
            </div>
          )}
        </section>

        {/* Feedback section */}
        <section>
          <h2 className="font-display text-2xl text-bark mb-3">Bantu Kami</h2>
          <FeedbackButton variant="card" />
        </section>
      </div>

      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)}>
        <div className="text-5xl">😢</div>
        <h2 className="mt-3 font-display text-2xl text-bark">Hapus profil ini?</h2>
        <p className="text-stone-600 mt-1">Bintang & lencana juga akan hilang.</p>
        <div className="mt-5 flex gap-3 justify-center">
          <BigButton variant="ghost" size="md" onClick={() => setConfirmDelete(null)}>
            Batal
          </BigButton>
          <BigButton
            variant="danger"
            size="md"
            onClick={async () => {
              if (confirmDelete) {
                await removeProfile(confirmDelete);
                setConfirmDelete(null);
              }
            }}
          >
            Hapus
          </BigButton>
        </div>
      </Modal>

      <EditKidModal
        kid={editing}
        onClose={() => setEditing(null)}
        onSave={async (id, patch) => {
          await updateProfile(id, patch);
          setEditing(null);
        }}
      />
    </div>
  );
}

interface KidCardProps {
  profile: KidProfile;
  progress?: KidProgressData;
  onDelete: () => void;
  onEdit: () => void;
}

function KidCard({ profile, progress, onDelete, onEdit }: KidCardProps) {
  const ageInfo = AGE_LABELS[profile.ageGroup];
  const islandsForKid = islandsForAge(profile.ageGroup);

  // Hanya hitung game yang relevan untuk kelompok usia ini
  const relevantGames = islandsForKid.flatMap((i) => i.games);
  const totalGames = relevantGames.length;
  const totalStarsMax = totalGames * 3;
  const totalStars = relevantGames.reduce(
    (acc, g) => acc + (progress?.games[g.id]?.stars ?? 0),
    0
  );
  const totalPlays = progress
    ? Object.values(progress.games).reduce((acc, g) => acc + (g?.timesPlayed ?? 0), 0)
    : 0;

  // Lencana yang relevan dengan ageGroup (filter master TK vs SD)
  const tkBadgeCodes = ["letters-master", "numbers-master", "colors-master", "science-master"];
  const sdBadgeCodes = [
    "mathlete",
    "young-reader",
    "polyglot",
    "junior-scientist",
    "young-coder",
    "geographer",
    "historian",
    "storyteller",
  ];
  const visibleBadges = BADGES.filter((b) => {
    if (profile.ageGroup === "tk") return !sdBadgeCodes.includes(b.code);
    return !tkBadgeCodes.includes(b.code);
  });
  const earnedCount = (progress?.badges ?? []).filter((bb) =>
    visibleBadges.some((vb) => vb.code === bb.code)
  ).length;

  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-white border-4 border-bark/15 rounded-3xl shadow-chunky p-5"
    >
      <div className="flex items-start gap-3">
        <div className="text-5xl">{profile.avatar}</div>
        <div className="flex-1">
          <div className="font-display text-xl text-bark">{profile.name}</div>
          <div className="text-sm text-stone-600 flex items-center gap-2 flex-wrap">
            <span className="bg-stone-100 rounded-full px-2 py-0.5 font-bold text-xs">
              {ageInfo.emoji} {ageInfo.label}
            </span>
            <span>·</span>
            <span>{totalPlays}x main</span>
            <span>·</span>
            <span>{earnedCount} lencana</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Stars value={Math.min(3, Math.round((totalStars / Math.max(1, totalStarsMax)) * 3))} size={20} />
            <span className="text-sm font-bold text-stone-700">
              {totalStars}/{totalStarsMax} ⭐
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <button
            onClick={onEdit}
            className="kz-no-select w-8 h-8 rounded-full bg-sky text-white text-sm font-bold border-2 border-white shadow-chunky flex items-center justify-center"
            aria-label="Edit"
            title="Edit profil"
          >
            ✎
          </button>
          <button
            onClick={onDelete}
            className="kz-no-select w-8 h-8 rounded-full bg-rose-500 text-white text-sm font-bold border-2 border-white shadow-chunky flex items-center justify-center"
            aria-label="Hapus"
            title="Hapus profil"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Per-island/zona stars */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {islandsForKid.map((island) => {
          const ids = island.games.map((g) => g.id);
          const max = ids.length * 3;
          const got = progress
            ? ids.reduce((acc, id) => acc + (progress.games[id]?.stars ?? 0), 0)
            : 0;
          return (
            <div
              key={island.id}
              className="rounded-2xl border-2 border-bark/15 px-3 py-2 flex items-center gap-2"
              style={{ background: island.bgFrom }}
            >
              <span className="text-2xl">{island.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-bark truncate">{island.title}</div>
                <div className="text-xs font-bold text-stone-700">
                  {got}/{max} ⭐
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Badges */}
      <div className="mt-4">
        <div className="text-sm font-bold text-stone-600 mb-2">Lencana</div>
        <div className="flex flex-wrap gap-2">
          {visibleBadges.map((b) => {
            const earned = progress?.badges.find((x) => x.code === b.code);
            return <BadgeChip key={b.code} badge={b} earned={!!earned} />;
          })}
        </div>
      </div>
    </motion.div>
  );
}

function BadgeChip({ badge, earned }: { badge: BadgeDef; earned: boolean }) {
  return (
    <div
      className={
        "rounded-2xl border-2 px-2 py-1 text-xs font-bold flex items-center gap-1 " +
        (earned
          ? "bg-sun/30 border-amber-700 text-bark"
          : "bg-stone-100 border-stone-300 text-stone-400")
      }
      title={`${badge.title} — ${badge.description}`}
    >
      <span className={"text-lg " + (earned ? "" : "grayscale opacity-50")}>{badge.emoji}</span>
      <span className="hidden sm:inline">{badge.title}</span>
    </div>
  );
}

interface EditKidModalProps {
  kid: KidProfile | null;
  onClose: () => void;
  onSave: (id: string, patch: Partial<Pick<KidProfile, "name" | "avatar" | "ageGroup">>) => Promise<void>;
}

function EditKidModal({ kid, onClose, onSave }: EditKidModalProps) {
  const [name, setName] = useState(kid?.name ?? "");
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(kid?.ageGroup ?? "tk");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (kid) {
      setName(kid.name);
      setAgeGroup(kid.ageGroup);
      setSaving(false);
    }
  }, [kid]);

  return (
    <Modal open={!!kid} onClose={onClose}>
      {kid && (
        <>
          <div className="text-5xl">{kid.avatar}</div>
          <h2 className="mt-2 font-display text-2xl text-bark">Edit Profil</h2>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={16}
            placeholder="Nama panggilan"
            className="mt-4 w-full text-center font-display text-xl px-4 py-3 rounded-2xl border-4 border-bark/15 bg-white focus:outline-none focus:border-sun"
          />

          <div className="mt-4">
            <div className="text-sm font-bold text-stone-700 mb-2">Kelas</div>
            <div className="grid grid-cols-3 gap-2">
              {(["tk", "sd-awal", "sd-akhir"] as AgeGroup[]).map((ag) => {
                const info = AGE_LABELS[ag];
                return (
                  <button
                    key={ag}
                    onClick={() => setAgeGroup(ag)}
                    className={clsx(
                      "kz-no-select rounded-2xl border-2 p-3 transition flex flex-col items-center",
                      ageGroup === ag
                        ? "bg-sun border-amber-700 shadow-chunky"
                        : "bg-white border-bark/15 hover:bg-cream"
                    )}
                  >
                    <div className="text-2xl">{info.emoji}</div>
                    <div className="font-display text-base text-bark">{info.label}</div>
                    <div className="text-xs font-semibold text-stone-600">{info.sub}</div>
                  </button>
                );
              })}
            </div>
            {ageGroup !== kid.ageGroup && (
              <p className="mt-2 text-xs text-stone-600">
                Setelah ganti kelas, anak akan melihat peta dan game yang berbeda.
              </p>
            )}
          </div>

          <div className="mt-6 flex gap-3 justify-center">
            <BigButton variant="ghost" size="md" onClick={onClose}>
              Batal
            </BigButton>
            <BigButton
              variant="primary"
              size="md"
              disabled={saving || !name.trim()}
              onClick={async () => {
                setSaving(true);
                await onSave(kid.id, { name: name.trim(), ageGroup });
              }}
            >
              {saving ? "Menyimpan..." : "Simpan"}
            </BigButton>
          </div>
        </>
      )}
    </Modal>
  );
}

// Re-export ISLANDS for any consumer; not strictly needed here.
export { ISLANDS, ALL_GAMES };
