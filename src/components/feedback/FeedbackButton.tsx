import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Modal } from "@/components/ui/Modal";
import { BigButton } from "@/components/ui/BigButton";
import { FeedbackModal } from "@/components/feedback/FeedbackModal";
import { useAuthStore } from "@/store/authStore";
import type { FeedbackCategory, GameId } from "@/types";

interface FeedbackButtonProps {
  variant?: "card" | "icon";
  presetCategory?: FeedbackCategory;
  presetGameId?: GameId;
}

export function FeedbackButton({ variant = "card", presetCategory, presetGameId }: FeedbackButtonProps) {
  const nav = useNavigate();
  const user = useAuthStore((s) => s.user);
  const enabled = useAuthStore((s) => s.enabled);
  const [open, setOpen] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  function handleClick() {
    if (!enabled) {
      setShowLoginPrompt(true);
      return;
    }
    if (!user) {
      setShowLoginPrompt(true);
      return;
    }
    setOpen(true);
  }

  return (
    <>
      {variant === "card" ? (
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-gradient-to-br from-sun/30 via-cream to-cherry/15 border-4 border-bark/15 rounded-3xl shadow-chunky p-5 flex items-center justify-between gap-3 flex-wrap"
        >
          <div className="flex items-start gap-3">
            <div className="text-4xl">💌</div>
            <div>
              <h3 className="font-display text-xl text-bark">
                Punya saran atau masukan?
              </h3>
              <p className="text-sm text-stone-700 font-semibold">
                Bantu kami menjadikan KidzZone lebih baik untuk anak-anak.
              </p>
            </div>
          </div>
          <BigButton size="sm" variant="primary" onClick={handleClick}>
            ✏️ Beri Masukan
          </BigButton>
        </motion.div>
      ) : (
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleClick}
          className="kz-no-select w-12 h-12 rounded-full bg-white border-2 border-bark/15 shadow-chunky flex items-center justify-center text-xl"
          aria-label="Beri masukan"
          title="Beri masukan / lapor bug"
        >
          🐞
        </motion.button>
      )}

      <FeedbackModal
        open={open}
        onClose={() => setOpen(false)}
        presetCategory={presetCategory}
        presetGameId={presetGameId}
      />

      <Modal open={showLoginPrompt} onClose={() => setShowLoginPrompt(false)}>
        <div className="text-5xl">🔐</div>
        <h2 className="mt-2 font-display text-2xl text-bark">
          {enabled ? "Login Dulu Yuk!" : "Belum Tersedia"}
        </h2>
        <p className="text-stone-600 mt-1">
          {enabled
            ? "Untuk mengirim masukan, masuk sebagai orang tua dulu ya."
            : "Fitur masukan butuh akun online. Aktifkan Firebase dulu."}
        </p>
        <div className="mt-5 flex gap-2 justify-center flex-wrap">
          <BigButton variant="ghost" size="md" onClick={() => setShowLoginPrompt(false)}>
            Nanti
          </BigButton>
          {enabled && (
            <>
              <BigButton
                variant="secondary"
                size="md"
                onClick={() => {
                  setShowLoginPrompt(false);
                  nav("/orangtua/daftar");
                }}
              >
                Daftar
              </BigButton>
              <BigButton
                variant="primary"
                size="md"
                onClick={() => {
                  setShowLoginPrompt(false);
                  nav("/orangtua/masuk");
                }}
              >
                Masuk
              </BigButton>
            </>
          )}
        </div>
      </Modal>
    </>
  );
}
