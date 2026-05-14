import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

interface ConfettiBurstProps {
  trigger: boolean;
  intensity?: "small" | "big";
}

export function ConfettiBurst({ trigger, intensity = "big" }: ConfettiBurstProps) {
  const last = useRef(false);

  useEffect(() => {
    if (trigger && !last.current) {
      last.current = true;
      const opts: confetti.Options =
        intensity === "big"
          ? { particleCount: 120, spread: 90, origin: { y: 0.6 }, scalar: 1.1 }
          : { particleCount: 40, spread: 60, origin: { y: 0.7 }, scalar: 0.9 };
      confetti(opts);
      if (intensity === "big") {
        setTimeout(() => confetti({ ...opts, origin: { x: 0.2, y: 0.7 } }), 200);
        setTimeout(() => confetti({ ...opts, origin: { x: 0.8, y: 0.7 } }), 400);
      }
    }
    if (!trigger) last.current = false;
  }, [trigger, intensity]);

  return null;
}
