import clsx from "clsx";
import { motion } from "framer-motion";
import { useState } from "react";

interface StarRatingProps {
  value: number; // 1-5, 0 = belum pilih
  onChange: (value: number) => void;
  size?: "md" | "lg";
  labels?: string[]; // index 0..4 untuk rating 1..5
  disabled?: boolean;
}

const DEFAULT_LABELS = [
  "Kurang puas",
  "Cukup",
  "Lumayan",
  "Puas",
  "Sangat puas",
];

const SIZE_PX = { md: 36, lg: 48 } as const;

export function StarRating({
  value,
  onChange,
  size = "lg",
  labels = DEFAULT_LABELS,
  disabled,
}: StarRatingProps) {
  const [hover, setHover] = useState(0);
  const px = SIZE_PX[size];
  const display = hover || value;

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="flex items-center gap-1.5"
        onMouseLeave={() => setHover(0)}
      >
        {[1, 2, 3, 4, 5].map((i) => {
          const filled = i <= display;
          return (
            <motion.button
              key={i}
              type="button"
              disabled={disabled}
              onMouseEnter={() => setHover(i)}
              onClick={() => onChange(i)}
              whileHover={{ scale: disabled ? 1 : 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={
                value === i
                  ? { rotate: [-10, 8, 0], scale: [1, 1.15, 1] }
                  : { rotate: 0, scale: 1 }
              }
              transition={{ type: "spring", stiffness: 240 }}
              className={clsx(
                "kz-no-select transition-colors",
                disabled && "opacity-50 cursor-not-allowed"
              )}
              aria-label={`${i} bintang`}
            >
              <svg
                width={px}
                height={px}
                viewBox="0 0 24 24"
                fill={filled ? "#FFD23F" : "#E7E1D1"}
                stroke={filled ? "#C68A00" : "#B8B0A0"}
                strokeWidth="1.6"
                strokeLinejoin="round"
              >
                <path d="M12 2.5l2.9 6 6.6.95-4.8 4.65 1.15 6.6L12 17.7l-5.85 3 1.15-6.6L2.5 9.45l6.6-.95L12 2.5z" />
              </svg>
            </motion.button>
          );
        })}
      </div>
      <div
        className={clsx(
          "font-display text-sm h-5 transition-opacity",
          display > 0 ? "opacity-100 text-bark" : "opacity-0"
        )}
      >
        {display > 0 ? labels[display - 1] : ""}
      </div>
    </div>
  );
}
