import clsx from "clsx";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface MascotProps {
  message?: ReactNode;
  size?: "sm" | "md" | "lg";
  pose?: "wave" | "happy" | "think";
  className?: string;
}

const sizes = { sm: 80, md: 120, lg: 160 } as const;

/**
 * Maskot rubah ramah, ilustrasi inline SVG (tidak butuh aset eksternal).
 */
export function Mascot({ message, size = "md", pose = "happy", className }: MascotProps) {
  const px = sizes[size];

  return (
    <div className={clsx("flex items-end gap-3", className)}>
      <motion.div
        initial={{ scale: 0.6, rotate: -8 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
        className="kz-no-select"
        style={{ width: px, height: px }}
      >
        <FoxSVG pose={pose} />
      </motion.div>
      {message && (
        <motion.div
          initial={{ opacity: 0, x: -10, y: 10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 0.25 }}
          className="relative bg-white border-4 border-bark/15 shadow-chunky rounded-3xl px-5 py-3 max-w-xs text-stone-800 font-semibold text-base sm:text-lg"
        >
          <span
            aria-hidden
            className="absolute -left-2 bottom-4 w-4 h-4 bg-white border-l-4 border-b-4 border-bark/15 rotate-45"
          />
          {message}
        </motion.div>
      )}
    </div>
  );
}

function FoxSVG({ pose }: { pose: "wave" | "happy" | "think" }) {
  const eyeY = pose === "think" ? 60 : 58;
  const mouth =
    pose === "think"
      ? "M70 80 Q80 78 90 82"
      : "M65 78 Q80 92 95 78";

  return (
    <svg viewBox="0 0 160 160" className="w-full h-full">
      {/* shadow */}
      <ellipse cx="80" cy="146" rx="48" ry="6" fill="rgba(0,0,0,0.18)" />
      {/* body */}
      <path
        d="M40 130 Q40 100 80 100 Q120 100 120 130 Q120 148 80 148 Q40 148 40 130 Z"
        fill="#FF8A4C"
        stroke="#B25419"
        strokeWidth="3"
      />
      {/* belly */}
      <ellipse cx="80" cy="132" rx="22" ry="12" fill="#FFE7CC" />
      {/* head */}
      <circle cx="80" cy="74" r="42" fill="#FFA86A" stroke="#B25419" strokeWidth="3" />
      {/* ears */}
      <polygon points="42,40 50,12 70,38" fill="#FF8A4C" stroke="#B25419" strokeWidth="3" />
      <polygon points="118,40 110,12 90,38" fill="#FF8A4C" stroke="#B25419" strokeWidth="3" />
      <polygon points="48,38 53,22 64,38" fill="#FFD2B0" />
      <polygon points="112,38 107,22 96,38" fill="#FFD2B0" />
      {/* face mask */}
      <path
        d="M52 78 Q80 100 108 78 Q108 96 80 104 Q52 96 52 78 Z"
        fill="#FFE7CC"
      />
      {/* eyes */}
      <circle cx="65" cy={eyeY} r="5" fill="#2B1A0F" />
      <circle cx="95" cy={eyeY} r="5" fill="#2B1A0F" />
      <circle cx="66.6" cy={eyeY - 1.2} r="1.5" fill="white" />
      <circle cx="96.6" cy={eyeY - 1.2} r="1.5" fill="white" />
      {/* nose */}
      <ellipse cx="80" cy="72" rx="4" ry="3" fill="#2B1A0F" />
      {/* mouth */}
      <path d={mouth} stroke="#2B1A0F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* cheek blush */}
      <circle cx="56" cy="78" r="4" fill="#FF6B6B" opacity="0.55" />
      <circle cx="104" cy="78" r="4" fill="#FF6B6B" opacity="0.55" />

      {/* waving paw */}
      {pose === "wave" && (
        <g
          style={{
            transformOrigin: "118px 110px",
            animation: "wiggle 0.9s ease-in-out infinite",
          }}
        >
          <circle cx="124" cy="96" r="11" fill="#FF8A4C" stroke="#B25419" strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}
