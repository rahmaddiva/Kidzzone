import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { TopBar } from "@/components/layout/TopBar";
import { BigButton } from "@/components/ui/BigButton";
import { Modal } from "@/components/ui/Modal";
import { Mascot } from "@/components/ui/Mascot";
import { useKidStore } from "@/store/kidStore";
import { useSound } from "@/hooks/useSound";
import type { AgeGroup } from "@/types";
import clsx from "clsx";

const AVATARS = [
  "🦊",
  "🐻",
  "🐰",
  "🐼",
  "🐯",
  "🐵",
  "🦄",
  "🐶",
  "🐱",
  "🐧",
  "🐸",
  "🐨",
];

const AGE_GROUPS: { key: AgeGroup; label: string; sub: string; emoji: string }[] = [
  { key: "tk", label: "TK", sub: "4-6 tahun", emoji: "🧸" },
  { key: "sd-awal", label: "SD Awal", sub: "7-9 tahun", emoji: "🎒" },
  { key: "sd-akhir", label: "SD Akhir", sub: "10-12 tahun", emoji: "📚" },
];

export function ProfileSelect() {
  const nav = useNavigate();
  const profiles = useKidStore((s) => s.profiles);
  const selectKid = useKidStore((s) => s.selectKid);
  const addProfile = useKidStore((s) => s.addProfile);
  const removeProfile = useKidStore((s) => s.removeProfile);
  const { play } = useSound();

  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("tk");
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  async function handleAdd() {
    if (!name.trim()) return;
    play("pop");
    const profile = await addProfile(name, avatar, ageGroup);
    setName("");
    setAvatar(AVATARS[0]);
    setAgeGroup("tk");
    setAdding(false);
    await selectKid(profile.id);
    nav("/peta");
  }

  async function handleSelect(id: string) {
    play("pop");
    await selectKid(id);
    nav("/peta");
  }

  return (
    <div className="min-h-screen kz-grass">
      <TopBar showBack backTo="/" title="Pilih Profil" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-2 pb-12">
        <div className="flex flex-col items-center text-center">
          <Mascot size="md" message="Siapa yang mau main hari ini?" />
        </div>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
          <AnimatePresence>
            {profiles.map((p) => (
              <motion.button
                layout
                key={p.id}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelect(p.id)}
                className="kz-no-select relative bg-white border-4 border-bark/15 rounded-3xl p-4 shadow-chunky flex flex-col items-center gap-2 hover:bg-cream"
              >
                <div className="text-6xl">{p.avatar}</div>
                <div className="font-display text-xl text-bark">{p.name}</div>
                <div className="text-xs font-bold text-stone-500 bg-stone-100 rounded-full px-2 py-0.5">
                  {p.ageGroup === "tk"
                    ? "TK"
                    : p.ageGroup === "sd-awal"
                      ? "SD Awal"
                      : "SD Akhir"}
                </div>
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    setConfirmDelete(p.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setConfirmDelete(p.id);
                    }
                  }}
                  aria-label="Hapus profil"
                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-rose-500 text-white text-sm font-bold border-2 border-white shadow-chunky flex items-center justify-center cursor-pointer"
                >
                  ✕
                </span>
              </motion.button>
            ))}
          </AnimatePresence>

          <motion.button
            layout
            whileTap={{ scale: 0.95 }}
            onClick={() => setAdding(true)}
            className="kz-no-select bg-sun/20 border-4 border-dashed border-bark/30 rounded-3xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-sun/30 min-h-[160px]"
          >
            <div className="text-5xl">➕</div>
            <div className="font-display text-lg text-bark">Tambah Anak</div>
          </motion.button>
        </div>
      </div>

      <Modal open={adding} onClose={() => setAdding(false)}>
        <h2 className="font-display text-3xl text-bark">Tambah Profil</h2>
        <p className="text-stone-600 mt-1">Pilih ikon, nama, dan kelas</p>

        <div className="mt-5 grid grid-cols-6 gap-2">
          {AVATARS.map((a) => (
            <button
              key={a}
              onClick={() => {
                play("click");
                setAvatar(a);
              }}
              className={clsx(
                "kz-no-select aspect-square text-3xl rounded-2xl border-2 transition",
                avatar === a
                  ? "bg-sun border-amber-700 shadow-chunky"
                  : "bg-white border-bark/15 hover:bg-cream"
              )}
              aria-label={`Pilih ${a}`}
            >
              {a}
            </button>
          ))}
        </div>

        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={16}
          placeholder="Nama panggilan"
          className="mt-5 w-full text-center font-display text-2xl px-4 py-3 rounded-2xl border-4 border-bark/15 bg-white focus:outline-none focus:border-sun"
        />

        <div className="mt-4">
          <div className="text-sm font-bold text-stone-700 mb-2">Kelas</div>
          <div className="grid grid-cols-3 gap-2">
            {AGE_GROUPS.map((ag) => (
              <button
                key={ag.key}
                onClick={() => {
                  play("click");
                  setAgeGroup(ag.key);
                }}
                className={clsx(
                  "kz-no-select rounded-2xl border-2 p-3 transition flex flex-col items-center",
                  ageGroup === ag.key
                    ? "bg-sun border-amber-700 shadow-chunky"
                    : "bg-white border-bark/15 hover:bg-cream"
                )}
              >
                <div className="text-2xl">{ag.emoji}</div>
                <div className="font-display text-base text-bark">{ag.label}</div>
                <div className="text-xs font-semibold text-stone-600">{ag.sub}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-3 justify-center">
          <BigButton variant="ghost" size="md" onClick={() => setAdding(false)}>
            Batal
          </BigButton>
          <BigButton variant="primary" size="md" onClick={handleAdd} disabled={!name.trim()}>
            Simpan
          </BigButton>
        </div>
      </Modal>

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
    </div>
  );
}
