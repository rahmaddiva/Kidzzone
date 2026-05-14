import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameShell } from "@/games/shared/GameShell";
import { DnDWrapper, Draggable, Droppable } from "@/games/shared/DnDWrapper";
import { getGame, getIsland } from "@/data/islands";
import type { DragEndEvent } from "@dnd-kit/core";

const FRUITS = ["🍎", "🍌", "🍓", "🍇", "🍊", "🍉", "🍑", "🥝", "🥭", "🍒", "🍐", "🥥"];

const ROUNDS = 8;

interface Round {
  count: number;
  fruit: string;
  choices: number[];
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeRounds(): Round[] {
  const rounds: Round[] = [];
  const used = new Set<number>();
  while (rounds.length < ROUNDS) {
    const count = Math.floor(Math.random() * 12) + 1; // 1..12
    if (used.has(count) && rounds.length < 12) {
      // try to vary numbers
      continue;
    }
    used.add(count);
    const fruit = FRUITS[Math.floor(Math.random() * FRUITS.length)];
    const distractors: number[] = [];
    while (distractors.length < 2) {
      const d = Math.max(1, Math.min(12, count + (Math.random() < 0.5 ? -1 : 1) * (Math.floor(Math.random() * 3) + 1)));
      if (d !== count && !distractors.includes(d)) distractors.push(d);
    }
    const choices = shuffle([count, ...distractors]);
    rounds.push({ count, fruit, choices });
  }
  return rounds;
}

export function CountTheFruit() {
  const game = getGame("count-the-fruit")!;
  const island = getIsland(game.islandId)!;
  const [rounds] = useState<Round[]>(() => makeRounds());
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState<number | null>(null);

  return (
    <GameShell
      gameId="count-the-fruit"
      island={island}
      title={game.title}
      tutorial={
        <>
          Hitung jumlah buahnya, lalu tarik <b>angkanya</b> ke keranjang. Semangat!
        </>
      }
    >
      {({ finish, onCorrect, onWrong, setProgress }) => {
        const round = rounds[idx];
        if (!round) return null;

        function handleDragEnd(event: DragEndEvent) {
          if (!event.over) return;
          const dropped = Number(event.active.id);
          if (dropped === round.count) {
            onCorrect();
            const nextScore = score + 100;
            setScore(nextScore);
            const next = idx + 1;
            setProgress(next / ROUNDS);
            if (next >= ROUNDS) {
              const stars = computeStars(mistakes);
              setTimeout(() => finish({ stars, score: nextScore }), 500);
            } else {
              setTimeout(() => setIdx(next), 500);
            }
          } else {
            onWrong();
            setMistakes((m) => m + 1);
            setShake(dropped);
            setTimeout(() => setShake(null), 400);
          }
        }

        return (
          <DnDWrapper onDragEnd={handleDragEnd}>
            <div className="text-center mb-2 font-bold text-stone-700">
              Soal {idx + 1} / {ROUNDS}
            </div>
            <p className="text-center text-xs sm:text-sm text-stone-600 mb-3">
              Tarik angka ke keranjang, atau <b>tap angka</b> lalu <b>tap keranjang</b>.
            </p>

            {/* Fruit area */}
            <div className="flex justify-center mb-6">
              <div className="bg-white border-4 border-bark/15 rounded-3xl p-4 shadow-soft min-w-[18rem] max-w-md">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={`${round.fruit}-${round.count}-${idx}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-6 gap-1 justify-items-center"
                  >
                    {Array.from({ length: round.count }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.05 * i, type: "spring", stiffness: 240 }}
                        className="text-4xl sm:text-5xl"
                      >
                        {round.fruit}
                      </motion.span>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Drop basket */}
            <div className="flex justify-center mb-6">
              <Droppable
                id="basket"
                className="w-44 h-28 sm:w-56 sm:h-32 bg-amber-100 border-4 border-dashed border-amber-700/50 rounded-[2rem] flex items-center justify-center shadow-soft"
                activeClassName="bg-amber-200 scale-105 transition"
              >
                <div className="text-5xl">🧺</div>
              </Droppable>
            </div>

            {/* Number choices */}
            <div className="flex justify-center gap-4 flex-wrap">
              {round.choices.map((n) => (
                <motion.div
                  key={n}
                  animate={shake === n ? { x: [-6, 6, -4, 4, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Draggable id={String(n)} className="block">
                    <span className="kz-no-select inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-sky text-white font-display text-5xl shadow-chunky border-2 border-sky-900/30">
                      {n}
                    </span>
                  </Draggable>
                </motion.div>
              ))}
            </div>
          </DnDWrapper>
        );
      }}
    </GameShell>
  );
}

function computeStars(mistakes: number): number {
  if (mistakes === 0) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}
