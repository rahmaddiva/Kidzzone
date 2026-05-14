import clsx from "clsx";
import { motion } from "framer-motion";

interface StarsProps {
  value: number; // 0..3
  size?: number;
  animate?: boolean;
  className?: string;
}

export function Stars({ value, size = 28, animate = false, className }: StarsProps) {
  return (
    <div className={clsx("inline-flex items-center gap-1", className)}>
      {[0, 1, 2].map((i) => {
        const filled = i < value;
        const Star = (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={filled ? "#FFD23F" : "#E7E1D1"}
            stroke={filled ? "#C68A00" : "#B8B0A0"}
            strokeWidth="1.4"
            strokeLinejoin="round"
          >
            <path d="M12 2.5l2.9 6 6.6.95-4.8 4.65 1.15 6.6L12 17.7l-5.85 3 1.15-6.6L2.5 9.45l6.6-.95L12 2.5z" />
          </svg>
        );
        return animate && filled ? (
          <motion.div
            key={i}
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", delay: 0.1 * i, stiffness: 240 }}
          >
            {Star}
          </motion.div>
        ) : (
          <div key={i}>{Star}</div>
        );
      })}
    </div>
  );
}
