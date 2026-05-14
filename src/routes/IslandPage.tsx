import { Navigate, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { TopBar } from "@/components/layout/TopBar";
import { Stars } from "@/components/ui/Stars";
import { getIsland } from "@/data/islands";
import { useKidStore } from "@/store/kidStore";
import { useSound } from "@/hooks/useSound";
import type { IslandId } from "@/types";

export function IslandPage() {
  const { islandId } = useParams<{ islandId: IslandId }>();
  const island = islandId ? getIsland(islandId) : undefined;
  const nav = useNavigate();
  const progress = useKidStore((s) => s.progress);
  const { play } = useSound();

  if (!island) return <Navigate to="/peta" replace />;

  return (
    <div
      className="min-h-screen relative"
      style={{ background: `linear-gradient(180deg, ${island.bgFrom}, ${island.bgTo})` }}
    >
      <TopBar showBack backTo="/peta" title={island.title} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-2 pb-12">
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            initial={{ scale: 0.5, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 220 }}
            className="text-7xl"
          >
            {island.emoji}
          </motion.div>
          <p className="font-semibold text-stone-700 text-lg">{island.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {island.games.map((game, i) => {
            const gp = progress?.games[game.id];
            return (
              <motion.button
                key={game.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 220 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  play("pop");
                  nav(`/main/${game.id}`);
                }}
                className="kz-no-select bg-white border-4 border-bark/15 rounded-3xl p-5 shadow-chunky text-left flex items-center gap-4"
              >
                <div className="text-6xl">{game.emoji}</div>
                <div className="flex-1">
                  <h3 className="font-display text-2xl text-bark">{game.title}</h3>
                  <p className="text-stone-600 font-semibold">{game.description}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <Stars value={gp?.stars ?? 0} size={22} />
                    {gp?.timesPlayed ? (
                      <span className="text-sm font-bold text-stone-500">
                        Sudah dimainkan {gp.timesPlayed}x
                      </span>
                    ) : (
                      <span className="text-sm font-bold text-stone-500">Belum dimainkan</span>
                    )}
                  </div>
                </div>
                <div className="font-display text-4xl text-bark/40">▶</div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
