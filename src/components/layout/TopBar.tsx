import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useKidStore } from "@/store/kidStore";
import { useSound } from "@/hooks/useSound";
import { useState, useEffect } from "react";

interface TopBarProps {
  title?: string;
  showBack?: boolean;
  backTo?: string;
  className?: string;
}

export function TopBar({ title, showBack, backTo, className }: TopBarProps) {
  const nav = useNavigate();
  const activeKid = useKidStore((s) => s.activeKid);
  const { toggleMute } = useSound();
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMuted(useSoundMuted());
  }, []);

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
