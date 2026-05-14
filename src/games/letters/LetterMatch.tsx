import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameShell } from "@/games/shared/GameShell";
import { DnDWrapper, Draggable, Droppable } from "@/games/shared/DnDWrapper";
import { getGame, getIsland } from "@/data/islands";
import type { DragEndEvent } from "@dnd-kit/core";

interface LetterPair {
  letter: string;
  word: string;
  emoji: string;
}

const PAIRS: LetterPair[] = [
  { letter: "A", word: "Apel", emoji: "🍎" },
  { letter: "B", word: "Bola", emoji: "⚽" },
  { letter: "C", word: "Cabai", emoji: "🌶️" },
  { letter: "D", word: "Domba", emoji: "🐑" },
  { letter: "E", word: "Es Krim", emoji: "🍦" },
  { letter: "F", word: "Foto", emoji: "📷" },
  { letter: "G", word: "Gajah", emoji: "🐘" },
  { letter: "H", word: "Hati", emoji: "❤️" },
  { letter: "I", word: "Ikan", emoji: "🐟" },
  { letter: "J", word: "Jeruk", emoji: "🍊" },
  { letter: "K", word: "Kucing", emoji: "🐱" },
  { letter: "L", word: "Lampu", emoji: "💡" },
  { letter: "M", word: "Matahari", emoji: "☀️" },
  { letter: "N", word: "Nanas", emoji: "🍍" },
  { letter: "O", word: "Otak", emoji: "🧠" },
  { letter: "P", word: "Pisang", emoji: "🍌" },
  { letter: "Q", word: "Queso", emoji: "🧀" },
  { letter: "R", word: "Rusa", emoji: "🦌" },
  { letter: "S", word: "Singa", emoji: "🦁" },
  { letter: "T", word: "Topi", emoji: "🎩" },
  { letter: "U", word: "Ubi", emoji: "🥔" },
  { letter: "V", word: "Vas Bunga", emoji: "🏺" },
  { letter: "W", word: "Wortel", emoji: "🥕" },
  { letter: "X", word: "Xilofon", emoji: "🎼" },
  { letter: "Y", word: "Yoyo", emoji: "🪀" },
  { letter: "Z", word: "Zebra", emoji: "🦓" },
];

const ROUNDS = 6;
const CHOICES_PER_ROUND = 3;

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Round {
  target: LetterPair;
  letters: string[];
}

function makeRounds(): Round[] {
  const picks = shuffle(PAIRS).slice(0, ROUNDS);
  return picks.map((target) => {
    const distractors = shuffle(
      PAIRS.filter((p) => p.letter !== target.letter)
    )
      .slice(0, CHOICES_PER_ROUND - 1)
      .map((p) => p.letter);
    const letters = shuffle([target.letter, ...distractors]);
    return { target, letters };
  });
}

export function LetterMatch() {
  const game = getGame("letter-match")!;
  const island = getIsland(game.islandId)!;
  const [rounds] = useState<Round[]>(() => makeRounds());
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState<string | null>(null);

  return (
    <GameShell
      gameId="letter-match"
      island={island}
      title={game.title}
      tutorial={
        <>
          Lihat gambarnya, lalu tarik <b>huruf awalannya</b> ke kotak gambar. Yuk coba!
        </>
      }
    >
      {({ finish, onCorrect, onWrong, setProgress }) => {
        const round = rounds[idx];
        if (!round) return null;

        function handleDragEnd(event: DragEndEvent) {
          if (!event.over) return;
          const dropped = event.active.id as string;
          if (dropped === round.target.letter) {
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
              Tarik huruf ke kotak gambar, atau <b>tap huruf</b> lalu <b>tap kotak</b>.
            </p>

            <div className="flex justify-center mb-6">
              <Droppable
                id="target"
                className="w-48 h-48 sm:w-56 sm:h-56 bg-white border-4 border-dashed border-bark/30 rounded-3xl flex items-center justify-center shadow-soft"
                activeClassName="border-sun bg-sun/10 scale-105 transition"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={round.target.word}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 220 }}
                    className="text-center"
                  >
                    <div className="text-7xl sm:text-8xl">{round.target.emoji}</div>
                    <div className="font-display text-xl text-bark mt-1">
                      {round.target.word}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </Droppable>
            </div>

            <div className="flex justify-center gap-4 flex-wrap">
              {round.letters.map((l) => (
                <motion.div
                  key={l}
                  animate={shake === l ? { x: [-6, 6, -4, 4, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Draggable id={l} className="block">
                    <span className="kz-no-select inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-cherry text-white font-display text-5xl shadow-chunky border-2 border-rose-900/30">
                      {l}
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
