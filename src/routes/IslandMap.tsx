import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { TopBar } from "@/components/layout/TopBar";
import { Stars } from "@/components/ui/Stars";
import { islandsForAge } from "@/data/islands";
import { useKidStore } from "@/store/kidStore";
import { useSound } from "@/hooks/useSound";
import type { IslandMeta } from "@/types";

export function IslandMap() {
  const nav = useNavigate();
  const activeKid = useKidStore((s) => s.activeKid);
  const progress = useKidStore((s) => s.progress);
  const { play } = useSound();

  const islands = activeKid ? islandsForAge(activeKid.ageGroup) : [];

  function totalStars(island: IslandMeta) {
    if (!progress) return { stars: 0, max: island.games.length * 3 };
    let s = 0;
    for (const g of island.games) {
      s += progress.games[g.id]?.stars ?? 0;
    }
    return { stars: s, max: island.games.length * 3 };
  }

  return (
    <div className="min-h-screen kz-sky relative overflow-hidden">
      <TopBar showBack backTo="/" title="Peta Pulau" />

      {/* clouds */}
      <Cloud className="left-[5%] top-[12%]" />
      <Cloud className="right-[10%] top-[20%]" delay={1.5} scale={0.8} />
      <Cloud className="left-[20%] bottom-[12%]" delay={0.7} scale={1.2} />
      <Cloud className="right-[8%] bottom-[18%]" delay={1.1} scale={0.9} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-16">
        <p className="text-center text-stone-700 font-semibold mb-6">
          {activeKid?.ageGroup === "tk"
            ? "Pilih pulau yang mau kamu jelajahi!"
            : "Pilih zona pelajaran yang mau kamu mainkan!"}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7">
          {islands.map((island, i) => {
            const { stars, max } = totalStars(island);
            return (
              <motion.button
                key={island.id}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 220 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  play("whoosh");
                  nav(`/pulau/${island.id}`);
                }}
                className="kz-no-select relative text-left rounded-[2rem] p-6 border-4 border-white/70 shadow-chunkyLg overflow-hidden"
                style={{
                  background: `linear-gradient(160deg, ${island.bgFrom}, ${island.bgTo})`,
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-3xl text-bark">{island.title}</h2>
                    <p className="text-stone-700 font-semibold mt-1">{island.subtitle}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <Stars value={Math.min(3, Math.round((stars / Math.max(1, max)) * 3))} />
                      <span className="text-sm font-bold text-stone-700">
                        {stars}/{max} ⭐
                      </span>
                    </div>
                  </div>
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="text-7xl drop-shadow-[0_4px_0_rgba(0,0,0,0.15)]"
                  >
                    {island.emoji}
                  </motion.div>
                </div>

                <div className="mt-5 flex items-center justify-between text-sm font-bold text-bark/80">
                  <span>
                    {island.games.length} permainan
                  </span>
                  <span className="bg-white/70 rounded-full px-3 py-1 border border-bark/15">
                    Mainkan →
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Cloud({
  className,
  scale = 1,
  delay = 0,
}: {
  className?: string;
  scale?: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ x: -10, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay }}
      className={`absolute kz-no-select pointer-events-none ${className ?? ""}`}
      style={{
        animation: `float 8s ease-in-out ${delay}s infinite`,
        transform: `scale(${scale})`,
      }}
      aria-hidden
    >
      <svg viewBox="0 0 120 60" width={140 * scale} height={70 * scale}>
        <ellipse cx="30" cy="40" rx="25" ry="18" fill="white" />
        <ellipse cx="60" cy="32" rx="32" ry="22" fill="white" />
        <ellipse cx="90" cy="42" rx="22" ry="16" fill="white" />
      </svg>
    </motion.div>
  );
}
