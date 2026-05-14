import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";

const SHAPES = ["⭐", "❤️", "🔷", "🌸", "⚪", "🌙", "☁️", "❄️"];
const STAGE_HEIGHT = 380;
const TARGET_NEEDED = 8; // bentuk benar yang harus dikumpulkan

interface Item {
  id: number;
  shape: string;
  x: number;
  startTs: number;
  duration: number;
  isTarget: boolean;
}

function pickDifferent(exclude: string) {
  let s = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  while (s === exclude) s = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  return s;
}

export function ShapeRunner() {
  const game = getGame("shape-runner")!;
  const island = getIsland(game.islandId)!;
  return (
    <GameShell
      gameId="shape-runner"
      island={island}
      title={game.title}
      tutorial={
        <>
          Kumpulkan <b>hanya bentuk yang sama</b> dengan target di atas. Hindari bentuk lain!
        </>
      }
    >
      {(p) => <Stage {...p} />}
    </GameShell>
  );
}

function Stage({ finish, onCorrect, onWrong, setProgress }: GameShellChildProps) {
  const [target, setTarget] = useState(() => SHAPES[Math.floor(Math.random() * SHAPES.length)]);
  const [items, setItems] = useState<Item[]>([]);
  const [collected, setCollected] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [score, setScore] = useState(0);
  const idRef = useRef(1);
  const finishedRef = useRef(false);

  // Spawner
  useEffect(() => {
    if (finishedRef.current) return;
    const i = setInterval(() => {
      if (finishedRef.current) return;
      const isTarget = Math.random() < 0.5;
      const shape = isTarget ? target : pickDifferent(target);
      setItems((prev) => [
        ...prev,
        {
          id: idRef.current++,
          shape,
          x: 0.05 + Math.random() * 0.85,
          startTs: performance.now(),
          duration: 2300 + Math.random() * 700,
          isTarget,
        },
      ]);
    }, 650);
    return () => clearInterval(i);
  }, [target]);

  // Cleanup
  useEffect(() => {
    const i = setInterval(() => {
      const now = performance.now();
      setItems((prev) => prev.filter((it) => now - it.startTs <= it.duration + 200));
    }, 250);
    return () => clearInterval(i);
  }, []);

  function handleTap(it: Item) {
    if (finishedRef.current) return;
    setItems((prev) => prev.filter((p) => p.id !== it.id));
    if (it.isTarget) {
      onCorrect();
      const c = collected + 1;
      setCollected(c);
      const s = score + 100;
      setScore(s);
      setProgress(c / TARGET_NEEDED);
      if (c >= TARGET_NEEDED && !finishedRef.current) {
        finishedRef.current = true;
        const stars = wrong === 0 ? 3 : wrong <= 3 ? 2 : 1;
        setTimeout(() => finish({ stars, score: s }), 400);
      } else if (c % 3 === 0) {
        setTarget(pickDifferent(target));
      }
    } else {
      onWrong();
      setWrong((w) => w + 1);
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-display text-lg text-bark">Kumpulkan:</span>
        <motion.span
          key={target}
          initial={{ scale: 0.5, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-lavender text-white text-4xl shadow-chunky border-2 border-purple-900/30"
        >
          {target}
        </motion.span>
        <div className="text-sm font-bold text-stone-700">
          {collected}/{TARGET_NEEDED} · ❌ {wrong}
        </div>
      </div>

      <div
        className="relative w-full max-w-xl bg-gradient-to-b from-purple-50 to-pink-50 border-4 border-bark/15 rounded-3xl shadow-soft overflow-hidden"
        style={{ height: STAGE_HEIGHT }}
      >
        <AnimatePresence>
          {items.map((it) => (
            <motion.button
              key={it.id}
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: STAGE_HEIGHT + 60, opacity: 1 }}
              exit={{ scale: 1.4, opacity: 0 }}
              transition={{
                duration: it.duration / 1000,
                ease: "linear",
                opacity: { duration: 0.2 },
              }}
              onClick={() => handleTap(it)}
              style={{ left: `calc(${it.x * 100}% - 28px)` }}
              className="absolute kz-no-select w-14 h-14 rounded-2xl bg-white border-2 border-bark/20 shadow-chunky text-3xl flex items-center justify-center"
            >
              {it.shape}
            </motion.button>
          ))}
        </AnimatePresence>

        <div className="absolute left-0 right-0 bottom-0 h-3 bg-grass/40" />
      </div>
    </div>
  );
}
