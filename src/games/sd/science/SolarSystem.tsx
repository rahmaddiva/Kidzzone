import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";

interface Planet {
  name: string;
  emoji: string;
  desc: string;
}

const PLANETS: Planet[] = [
  { name: "Merkurius", emoji: "🌑", desc: "Planet terdekat dengan Matahari" },
  { name: "Venus", emoji: "🟠", desc: "Planet paling panas" },
  { name: "Bumi", emoji: "🌍", desc: "Rumah kita, satu-satunya berpenghuni" },
  { name: "Mars", emoji: "🔴", desc: "Planet merah, tetangga Bumi" },
  { name: "Yupiter", emoji: "🟤", desc: "Planet terbesar di tata surya" },
  { name: "Saturnus", emoji: "🪐", desc: "Punya cincin yang indah" },
  { name: "Uranus", emoji: "🔵", desc: "Berputar miring, biru terang" },
  { name: "Neptunus", emoji: "🟦", desc: "Planet terjauh dari Matahari" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function SolarSystem() {
  const game = getGame("solar-system")!;
  const island = getIsland(game.islandId)!;
  const shuffled = useMemo(() => shuffle(PLANETS), []);
  return (
    <GameShell
      gameId="solar-system"
      island={island}
      title={game.title}
      tutorial={<>Urutkan planet dari yang <b>paling dekat</b> ke <b>paling jauh</b> dari Matahari ☀️.</>}
    >
      {(p) => <Stage {...p} pool={shuffled} />}
    </GameShell>
  );
}

function Stage({ finish, onCorrect, onWrong, setProgress, pool }: GameShellChildProps & { pool: Planet[] }) {
  const [picked, setPicked] = useState<Planet[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);

  function pick(p: Planet) {
    const expected = PLANETS[picked.length];
    if (p.name === expected.name) {
      onCorrect();
      const newPicked = [...picked, p];
      setPicked(newPicked);
      setScore((s) => s + 100);
      setProgress(newPicked.length / PLANETS.length);
      if (newPicked.length === PLANETS.length) {
        const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
        setTimeout(() => finish({ stars, score: score + 100 }), 600);
      }
    } else {
      onWrong();
      setMistakes((m) => m + 1);
    }
  }

  const remaining = pool.filter((p) => !picked.find((x) => x.name === p.name));

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-2 font-bold text-stone-700">
        Urutan {picked.length + 1} / {PLANETS.length}
        {mistakes > 0 && <span className="ml-2 text-rose-500">❌ {mistakes}</span>}
      </div>

      <div className="bg-gradient-to-r from-yellow-200 to-purple-200 border-4 border-bark/15 rounded-3xl p-3 mb-4">
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          <div className="text-3xl">☀️</div>
          {PLANETS.map((_, i) => {
            const placed = picked[i];
            return (
              <div
                key={i}
                className={clsx(
                  "min-w-[56px] aspect-square rounded-xl border-2 flex flex-col items-center justify-center text-xs",
                  placed
                    ? "bg-grass/40 border-emerald-700"
                    : i === picked.length
                      ? "bg-sun/30 border-amber-700 animate-pulse"
                      : "bg-stone-100 border-stone-300"
                )}
              >
                {placed ? (
                  <>
                    <span className="text-xl">{placed.emoji}</span>
                    <span className="font-bold text-bark text-[10px] truncate max-w-[50px]">{placed.name}</span>
                  </>
                ) : (
                  <span className="text-stone-400 font-display text-base">{i + 1}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <AnimatePresence>
          {remaining.map((p) => (
            <motion.button
              key={p.name}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => pick(p)}
              className="kz-no-select bg-white border-4 border-bark/20 rounded-2xl p-3 shadow-chunky text-center"
            >
              <div className="text-4xl">{p.emoji}</div>
              <div className="font-display text-bark text-sm mt-1">{p.name}</div>
              <div className="text-[10px] text-stone-600 mt-0.5 leading-tight">{p.desc}</div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
