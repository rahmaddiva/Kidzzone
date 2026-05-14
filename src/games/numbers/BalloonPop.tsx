import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";

const COUNT = 8; // pop angka 1..8 berurutan
const COLORS = ["#FF6B6B", "#3FB8FF", "#7BD389", "#FFD23F", "#B388FF", "#FF8FAB", "#FFA94D", "#5EE2D2"];

interface Balloon {
  id: number;
  number: number;
  x: number; // 0..1
  popped: boolean;
  color: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function BalloonPop() {
  const game = getGame("balloon-pop")!;
  const island = getIsland(game.islandId)!;
  return (
    <GameShell
      gameId="balloon-pop"
      island={island}
      title={game.title}
      tutorial={
        <>
          Pop balon mulai dari angka <b>1</b>, lalu <b>2</b>, lalu seterusnya. Hati-hati salah pilih ya!
        </>
      }
    >
      {(p) => <Stage {...p} />}
    </GameShell>
  );
}

function Stage({ finish, onCorrect, onWrong, setProgress }: GameShellChildProps) {
  const balloons = useMemo<Balloon[]>(() => {
    const positions = Array.from({ length: COUNT }, () => Math.random());
    return shuffle(
      Array.from({ length: COUNT }, (_, i) => ({
        id: i,
        number: i + 1,
        x: positions[i],
        popped: false,
        color: COLORS[i % COLORS.length],
      }))
    );
  }, []);

  const [state, setState] = useState<Balloon[]>(balloons);
  const [next, setNext] = useState(1);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setState(balloons);
  }, [balloons]);

  function handlePop(b: Balloon) {
    if (done || b.popped) return;
    if (b.number === next) {
      onCorrect();
      setState((prev) => prev.map((p) => (p.id === b.id ? { ...p, popped: true } : p)));
      const newNext = next + 1;
      setNext(newNext);
      const newScore = score + 100;
      setScore(newScore);
      setProgress((newNext - 1) / COUNT);
      if (newNext > COUNT) {
        setDone(true);
        const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
        setTimeout(() => finish({ stars, score: newScore }), 500);
      }
    } else {
      onWrong();
      setMistakes((m) => m + 1);
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div className="mb-3 font-bold text-stone-700">
        Pop angka berikutnya: <span className="font-display text-3xl text-cherry">{Math.min(next, COUNT)}</span>
      </div>

      <div className="relative w-full max-w-xl h-[420px] bg-gradient-to-b from-sky-100 to-cyan-50 border-4 border-bark/15 rounded-3xl shadow-soft overflow-hidden">
        {/* sun */}
        <div className="absolute right-3 top-3 w-12 h-12 rounded-full bg-sun shadow-[0_0_20px_4px_rgba(255,210,63,0.6)]" />
        {/* ground */}
        <div className="absolute left-0 right-0 bottom-0 h-6 bg-grass/40" />

        <AnimatePresence>
          {state.map((b, i) => (
            !b.popped && (
              <motion.button
                key={b.id}
                initial={{ y: 480, opacity: 0 }}
                animate={{
                  y: [380, 60, 380],
                  opacity: 1,
                }}
                exit={{ scale: 1.6, opacity: 0 }}
                transition={{
                  y: { duration: 6 + (i % 3), repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 0.3 },
                }}
                onClick={() => handlePop(b)}
                style={{
                  left: `calc(${b.x * 100}% - 36px)`,
                }}
                className="absolute kz-no-select w-[72px] flex flex-col items-center"
              >
                <div
                  className="w-16 h-20 rounded-full border-2 border-black/20 shadow-chunky flex items-center justify-center font-display text-3xl text-white"
                  style={{ background: b.color }}
                >
                  {b.number}
                </div>
                <div className="w-px h-10 bg-bark/40" />
              </motion.button>
            )
          ))}
        </AnimatePresence>
      </div>

      <p className="mt-3 text-xs sm:text-sm text-stone-600 font-semibold">
        Salah: {mistakes}
      </p>
    </div>
  );
}
