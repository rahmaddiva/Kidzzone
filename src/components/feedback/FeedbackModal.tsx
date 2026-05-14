import { useEffect, useState } from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { Modal } from "@/components/ui/Modal";
import { BigButton } from "@/components/ui/BigButton";
import { Mascot } from "@/components/ui/Mascot";
import { StarRating } from "@/components/feedback/StarRating";
import { useAuthStore } from "@/store/authStore";
import { useKidStore } from "@/store/kidStore";
import { submitFeedback } from "@/lib/feedback";
import type { FeedbackCategory, GameId } from "@/types";

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
  /** Preset kategori (mis. 'bug' dari Quick Feedback) — kalau ada, skip step kategori */
  presetCategory?: FeedbackCategory;
  /** Preset gameId untuk attach ke context (dari Quick Feedback di halaman game) */
  presetGameId?: GameId;
}

const CATEGORIES: { key: FeedbackCategory; label: string; emoji: string; desc: string }[] = [
  { key: "saran", label: "Saran", emoji: "💡", desc: "Ide untuk membuat KidzZone lebih baik" },
  { key: "bug", label: "Ada Bug", emoji: "🐞", desc: "Ada yang tidak berfungsi atau tampil aneh" },
  { key: "usul-konten", label: "Usul Konten", emoji: "🎮", desc: "Minta game atau pelajaran baru" },
  { key: "lainnya", label: "Lainnya", emoji: "💬", desc: "Pesan lain" },
];

const MAX_LEN = 500;
const MIN_LEN = 5;

export function FeedbackModal({ open, onClose, presetCategory, presetGameId }: FeedbackModalProps) {
  const user = useAuthStore((s) => s.user);
  const profiles = useKidStore((s) => s.profiles);
  const activeKid = useKidStore((s) => s.activeKid);

  const [step, setStep] = useState<1 | 2 | 3>(presetCategory ? 2 : 1);
  const [category, setCategory] = useState<FeedbackCategory | null>(presetCategory ?? null);
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Reset form saat modal dibuka
  useEffect(() => {
    if (open) {
      setStep(presetCategory ? 2 : 1);
      setCategory(presetCategory ?? null);
      setRating(0);
      setMessage("");
      setSubmitting(false);
      setError(null);
      setSuccess(false);
    }
  }, [open, presetCategory]);

  function pickCategory(c: FeedbackCategory) {
    setCategory(c);
    setStep(2);
  }

  function back() {
    if (step === 3) setStep(2);
    else if (step === 2 && !presetCategory) setStep(1);
  }

  async function handleSubmit() {
    if (!category || rating < 1 || message.trim().length < MIN_LEN) return;
    setSubmitting(true);
    setError(null);
    try {
      await submitFeedback({
        category,
        rating,
        message,
        kidsCount: profiles.length,
        ageGroup: activeKid?.ageGroup,
        gameId: presetGameId,
      });
      setSuccess(true);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Gagal mengirim. Coba lagi.";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  // Modal sukses
  if (success) {
    return (
      <Modal open={open} onClose={onClose} closeOnBackdrop={false}>
        <div className="text-6xl">🙏</div>
        <h2 className="mt-2 font-display text-3xl text-bark">Terima Kasih!</h2>
        <p className="text-stone-600 mt-2">
          Masukanmu sudah kami terima. Kami akan baca dan tindak lanjuti secepatnya.
        </p>
        <div className="mt-5 flex justify-center">
          <BigButton variant="primary" size="md" onClick={onClose}>
            Tutup
          </BigButton>
        </div>
      </Modal>
    );
  }

  // Belum login — minta login dulu (safety net, biasanya UI parent blokir di luar)
  if (!user) {
    return (
      <Modal open={open} onClose={onClose}>
        <div className="text-5xl">🔐</div>
        <h2 className="mt-2 font-display text-2xl text-bark">Login Dulu</h2>
        <p className="text-stone-600 mt-1">
          Untuk mengirim masukan, login sebagai orang tua dulu ya.
        </p>
        <div className="mt-5">
          <BigButton variant="primary" size="md" onClick={onClose}>
            Mengerti
          </BigButton>
        </div>
      </Modal>
    );
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="flex justify-center -mt-2 mb-1">
        <Mascot size="sm" pose="happy" />
      </div>
      <h2 className="font-display text-2xl text-bark">Beri Masukan</h2>

      {/* Step indicator */}
      <div className="flex items-center justify-center gap-1.5 mt-2">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={clsx(
              "h-1.5 rounded-full transition-all",
              s === step ? "bg-cherry w-8" : s < step ? "bg-grass w-4" : "bg-stone-300 w-4"
            )}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-4"
          >
            <p className="text-stone-600 mb-3">Kategori masukanmu?</p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  onClick={() => pickCategory(c.key)}
                  className="kz-no-select rounded-2xl border-4 border-bark/20 bg-white hover:bg-cream p-3 shadow-chunky text-left active:translate-y-1 active:shadow-none"
                >
                  <div className="text-3xl">{c.emoji}</div>
                  <div className="font-display text-bark text-base mt-1">{c.label}</div>
                  <div className="text-[11px] text-stone-600 leading-tight">{c.desc}</div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-4"
          >
            <p className="text-stone-600 mb-3">
              Seberapa puas dengan KidzZone? <span className="text-rose-500">*</span>
            </p>
            <StarRating value={rating} onChange={setRating} />
            <div className="mt-5 flex gap-2 justify-center">
              {!presetCategory && (
                <BigButton variant="ghost" size="md" onClick={back}>
                  Kembali
                </BigButton>
              )}
              <BigButton
                variant="primary"
                size="md"
                disabled={rating < 1}
                onClick={() => setStep(3)}
              >
                Lanjut
              </BigButton>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-4 text-left"
          >
            <label className="block">
              <span className="font-semibold text-bark text-sm">
                Pesan ({message.length}/{MAX_LEN})
              </span>
              <textarea
                autoFocus
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, MAX_LEN))}
                rows={5}
                placeholder="Tulis saran, bug, atau pesan untukmu..."
                className="mt-1 w-full px-3 py-2 rounded-2xl border-2 border-bark/20 bg-cream font-medium focus:outline-none focus:border-sun resize-none"
              />
              {message.length > 0 && message.length < MIN_LEN && (
                <span className="text-xs text-rose-500 font-bold">
                  Minimal {MIN_LEN} karakter
                </span>
              )}
            </label>
            <div className="text-xs text-stone-500 mt-2 font-semibold">
              📧 Akan dibalas ke: <b className="text-stone-700">{user.email}</b>
            </div>

            {error && (
              <div className="mt-3 bg-rose-100 border-2 border-rose-300 text-rose-800 rounded-2xl px-3 py-2 text-sm font-semibold">
                {error}
              </div>
            )}

            <div className="mt-5 flex gap-2 justify-center">
              <BigButton variant="ghost" size="md" onClick={back} disabled={submitting}>
                Kembali
              </BigButton>
              <BigButton
                variant="primary"
                size="md"
                disabled={submitting || message.trim().length < MIN_LEN}
                onClick={handleSubmit}
              >
                {submitting ? "Mengirim..." : "Kirim"}
              </BigButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
}
