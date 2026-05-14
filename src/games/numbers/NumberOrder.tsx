import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";

const ROUNDS = 6;

interface Round {
  numbers: number[];
  correctOrder: number[];
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildRounds(): Round[] {
  const rounds: Round[] = [];
  for (let i = 0; i < ROUNDS; i++) {
    const start = Math.floor(Math.random() * 6) + 1;
    const step = Math.random() < 0.5 ? 1 : 2;
    const correct = Array.from({ length: 4 }, (_, k) => start + k * step);
    rounds.push({ numbers: shuffle(correct), correctOrder: correct });
  }
  return rounds;
}

export function NumberOrder() {
  const game = getGame("number-order")!;
  const island = getIsland(game.islandId)!;
  const rounds = useMemo(() => buildRounds(), []);
  return (
    <GameShell
      gameId="number-order"
      island={island}
      title={game.title}
      tutorial={<>Klik angka dari yang <b>paling kecil</b> ke yang paling besar. Yuk, urutkan!</>}
    >
      {(p) => <Stage {...p} rounds={rounds} />}
    </GameShell>
  );
}

function Stage({ finish, onCorrect, onWrong, setProgress, rounds }: GameShellChildProps & { rounds: Round[] }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const round = rounds[idx];

  function pick(n: number) {
    const expected = round.correctOrder[picked.length];
    if (n === expected) {
      onCorrect();
      const newPicked = [...picked, n];
      setPicked(newPicked);
      setScore((s) => s + 50);
      if (newPicked.length === round.correctOrder.length) {
        const next = idx + 1;
        setProgress(next / rounds.length);
        if (next >= rounds.length) {
          const stars = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
          setTimeout(() => finish({ stars, score: score + 50 }), 600);
        } else {
          setTimeout(() => {
            setIdx(next);
            setPicked([]);
          }, 500);
        }
      }
    } else {
      onWrong();
      setMistakes((m) => m + 1);
    }
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="text-center mb-3 font-bold text-stone-700">
        Soal {idx + 1} / {rounds.length}
        {mistakes > 0 && <span className="ml-2 text-rose-500">❌ {mistakes}</span>}
      </div>

      {/* Slots */}
      <div className="grid grid-cols-4 gap-2 mb-5">
        {round.correctOrder.map((_, i) => {
          const isFilled = picked[i] !== undefined;
          return (
            <div
              key={i}
              className={clsx(
                "aspect-square rounded-2xl border-4 flex items-center justify-center font-display text-3xl sm:text-4xl",
                isFilled
                  ? "bg-grass/30 border-emerald-700 text-bark"
                  : i === picked.length
                    ? "bg-sun/30 border-amber-700 text-stone-400 animate-pulse"
                    : "bg-stone-100 border-stone-300 text-stone-400"
              )}
            >
              {isFilled ? picked[i] : i + 1}
            </div>
          );
        })}
      </div>

      {/* Choices */}
      <div className="grid grid-cols-2 gap-3">
        {round.numbers.map((n) => {
          const used = picked.includes(n);
          return (
            <motion.button
              key={n}
              whileTap={{ scale: 0.95 }}
              disabled={used}
              onClick={() => pick(n)}
              className={clsx(
                "kz-no-select rounded-3xl border-4 px-5 py-4 font-display text-3xl shadow-chunky",
                used ? "opacity-30 bg-stone-100 border-stone-300" : "bg-sky text-white border-sky-900/30 active:translate-y-1 active:shadow-none"
              )}
            >
              {n}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
