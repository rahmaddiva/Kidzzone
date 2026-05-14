import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";
import type { GameId } from "@/types";

export interface QuizQuestion {
  id: string;
  prompt: ReactNode;
  /** Pre-prompt area: bisa berisi gambar/paragraf (opsional) */
  hero?: ReactNode;
  options: { label: string; emoji?: string }[];
  correctIndex: number;
  /** Penjelasan singkat saat dijawab (opsional) */
  explanation?: string;
}

interface QuizGameProps {
  gameId: GameId;
  title: string;
  tutorial: ReactNode;
  questions: QuizQuestion[];
}

export function QuizGame({ gameId, title, tutorial, questions }: QuizGameProps) {
  const game = getGame(gameId)!;
  const island = getIsland(game.islandId)!;

  return (
    <GameShell gameId={gameId} island={island} title={title} tutorial={tutorial}>
      {(props) => <Stage {...props} questions={questions} />}
    </GameShell>
  );
}

function Stage({
  finish,
  onCorrect,
  onWrong,
  setProgress,
  questions,
}: GameShellChildProps & { questions: QuizQuestion[] }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);

  const q = questions[idx];

  useEffect(() => {
    setProgress(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!q) return null;

  function handlePick(i: number) {
    if (picked !== null) return;
    setPicked(i);
    setReveal(true);
    if (i === q.correctIndex) {
      onCorrect();
      setScore((s) => s + 100);
    } else {
      onWrong();
      setMistakes((m) => m + 1);
    }
    setTimeout(() => {
      const next = idx + 1;
      if (next >= questions.length) {
        const finalScore = score + (i === q.correctIndex ? 100 : 0);
        const stars = computeStars(mistakes + (i === q.correctIndex ? 0 : 1));
        finish({ stars, score: finalScore });
      } else {
        setProgress(next / questions.length);
        setIdx(next);
        setPicked(null);
        setReveal(false);
      }
    }, q.explanation ? 1700 : 900);
  }

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto">
      <div className="text-center mb-2 font-bold text-stone-700">
        Soal {idx + 1} / {questions.length}
      </div>

      {/* Question card */}
      <motion.div
        key={q.id}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full bg-white border-4 border-bark/15 rounded-3xl shadow-soft p-5 sm:p-6"
      >
        {q.hero && <div className="mb-3">{q.hero}</div>}
        <div className="font-display text-xl sm:text-2xl text-bark text-center">
          {q.prompt}
        </div>
      </motion.div>

      {/* Options */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
        <AnimatePresence>
          {q.options.map((opt, i) => {
            const isCorrect = i === q.correctIndex;
            const isPicked = picked === i;
            const showState = reveal && (isPicked || isCorrect);
            return (
              <motion.button
                key={`${q.id}-${i}`}
                whileTap={{ scale: 0.97 }}
                onClick={() => handlePick(i)}
                disabled={picked !== null}
                className={clsx(
                  "kz-no-select rounded-2xl border-4 px-4 py-4 text-left font-display text-lg shadow-chunky transition",
                  showState && isCorrect && "bg-grass/40 border-emerald-700 text-bark",
                  showState && !isCorrect && isPicked && "bg-rose-300 border-rose-700 text-bark",
                  !showState && "bg-white border-bark/20 text-bark hover:bg-cream",
                  picked !== null && !isPicked && !isCorrect && "opacity-60"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-stone-200 text-bark font-bold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt.emoji && <span className="text-2xl">{opt.emoji}</span>}
                  <span className="flex-1">{opt.label}</span>
                  {showState && isCorrect && <span className="text-2xl">✓</span>}
                  {showState && !isCorrect && isPicked && <span className="text-2xl">✗</span>}
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Explanation */}
      <AnimatePresence>
        {reveal && q.explanation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 bg-sun/30 border-2 border-amber-700/40 rounded-2xl px-4 py-2 text-bark font-semibold"
          >
            💡 {q.explanation}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function computeStars(mistakes: number) {
  if (mistakes === 0) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}
