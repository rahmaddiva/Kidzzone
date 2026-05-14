import clsx from "clsx";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useKidStore } from "@/store/kidStore";
import { useAuthStore } from "@/store/authStore";
import { useSound } from "@/hooks/useSound";
import { useState, useEffect, useMemo } from "react";
import { FeedbackButton } from "@/components/feedback/FeedbackButton";
import { ALL_GAMES } from "@/data/islands";
import type { GameId } from "@/types";

interface TopBarProps {
  title?: string;
  showBack?: boolean;
  backTo?: string;
  className?: string;
}

export function TopBar({ title, showBack, backTo, className }: TopBarProps) {
  const nav = useNavigate();
  const location = useLocation();
  const activeKid = useKidStore((s) => s.activeKid);
  const user = useAuthStore((s) => s.user);
  const { toggleMute } = useSound();
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMuted(useSoundMuted());
  }, []);

  // Detect kalau halaman saat ini adalah halaman game (/main/<gameId>)
  const currentGameId = useMemo<GameId | undefined>(() => {
    const match = location.pathname.match(/^\/main\/([^/]+)/);
    if (!match) return undefined;
    const slug = match[1];
    return ALL_GAMES.find((g) => g.id === slug)?.id;
  }, [location.pathname]);

  const showQuickFeedback = !!currentGameId && !!user;

  return (
    <header
      className={clsx(
        "w-full px-4 sm:px-6 py-3 flex items-center justify-between gap-3",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {showBack && (
          <motion.button
            onClick={() => (backTo ? nav(backTo) : nav(-1))}
            whileTap={{ scale: 0.9 }}
            className="kz-no-select w-12 h-12 rounded-full bg-white border-2 border-bark/15 shadow-chunky flex items-center justify-center text-2xl"
            aria-label="Kembali"
          >
            ←
          </motion.button>
        )}
        {title && (
          <h1 className="font-display text-2xl sm:text-3xl text-bark drop-shadow-sm">
            {title}
          </h1>
        )}
      </div>
      <div className="flex items-center gap-3">
        {activeKid && (
          <div className="hidden sm:flex items-center gap-2 bg-white/80 border-2 border-bark/15 rounded-full px-3 py-1.5 shadow-chunky">
            <span className="text-2xl leading-none">{activeKid.avatar}</span>
            <span className="font-semibold text-bark">{activeKid.name}</span>
          </div>
        )}
        {showQuickFeedback && (
          <FeedbackButton
            variant="icon"
            presetCategory="bug"
            presetGameId={currentGameId}
          />
        )}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMuted(toggleMute())}
          className="kz-no-select w-12 h-12 rounded-full bg-white border-2 border-bark/15 shadow-chunky flex items-center justify-center text-xl"
          aria-label={muted ? "Hidupkan suara" : "Matikan suara"}
        >
          {muted ? "🔇" : "🔊"}
        </motion.button>
      </div>
    </header>
  );
}

function useSoundMuted() {
  try {
    return localStorage.getItem("kidzzone:muted") === "1";
  } catch {
    return false;
  }
}
