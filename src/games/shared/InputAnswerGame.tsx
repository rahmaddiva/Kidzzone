import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";
import type { GameId } from "@/types";

export interface InputQuestion {
  id: string;
  hero?: ReactNode;
  prompt: ReactNode;
  /** Jawaban benar dalam string (case-insensitive untuk huruf, exact untuk angka) */
  answer: string;
  /** Karakter-karakter yang muncul di tombol (huruf untuk word builder, dll) */
  keys?: string[];
  /** Default 'numeric' (numpad) atau 'letters' (custom keys) */
  mode: "numeric" | "letters";
  /** Hint visual atau emoji */
  hint?: string;
}

interface InputAnswerGameProps {
  gameId: GameId;
  title: string;
  tutorial: ReactNode;
  questions: InputQuestion[];
}

export function InputAnswerGame({ gameId, title, tutorial, questions }: InputAnswerGameProps) {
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
}: GameShellChildProps & { questions: InputQuestion[] }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<"none" | "correct" | "wrong">("none");

  const q = questions[idx];

  useEffect(() => {
    setProgress(0);
    setInput("");
    setFeedback("none");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!q) return null;

  const maxLen = q.answer.length + 2;
  const keys = q.mode === "numeric" ? "1234567890".split("") : q.keys ?? [];

  function appendKey(k: string) {
    if (feedback !== "none") return;
    if (input.length >= maxLen) return;
    setInput((s) => s + k);
  }

  function backspace() {
    if (feedback !== "none") return;
    setInput((s) => s.slice(0, -1));
  }

  function check() {
    if (!input.trim()) return;
    const expected = q.answer.toLowerCase().replace(/\s+/g, "");
    const actual = input.toLowerCase().replace(/\s+/g, "");
    if (expected === actual) {
      onCorrect();
      setScore((s) => s + 100);
      setFeedback("correct");
      setTimeout(() => goNext(true), 700);
    } else {
      onWrong();
      setMistakes((m) => m + 1);
      setFeedback("wrong");
      setTimeout(() => {
        setFeedback("none");
        setInput("");
      }, 800);
    }
  }

  function goNext(addedScore: boolean) {
    const next = idx + 1;
    if (next >= questions.length) {
      const finalScore = score + (addedScore ? 100 : 0);
      const stars = computeStars(mistakes + (addedScore ? 0 : 1));
      finish({ stars, score: finalScore });
      return;
    }
    setIdx(next);
    setProgress(next / questions.length);
    setInput("");
    setFeedback("none");
  }

  return (
    <div className="flex flex-col items-center max-w-xl mx-auto">
      <div className="text-center mb-2 font-bold text-stone-700">
        Soal {idx + 1} / {questions.length}
      </div>

      <motion.div
        key={q.id}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full bg-white border-4 border-bark/15 rounded-3xl shadow-soft p-5 sm:p-6 text-center"
      >
        {q.hero && <div className="mb-3">{q.hero}</div>}
        <div className="font-display text-2xl sm:text-3xl text-bark mb-3">{q.prompt}</div>

        {/* Input display */}
        <motion.div
          animate={
            feedback === "wrong"
              ? { x: [-8, 8, -6, 6, 0] }
              : feedback === "correct"
                ? { scale: [1, 1.1, 1] }
                : {}
          }
          transition={{ duration: 0.4 }}
          className={clsx(
            "min-h-[64px] flex items-center justify-center font-display text-4xl rounded-2xl border-4 px-4 py-2 transition-colors",
            feedback === "correct" && "bg-grass/40 border-emerald-700 text-bark",
            feedback === "wrong" && "bg-rose-200 border-rose-700 text-bark",
            feedback === "none" && "bg-cream border-bark/20 text-bark"
          )}
        >
          {input || <span className="text-stone-400">_</span>}
        </motion.div>

        {q.hint && feedback === "wrong" && (
          <div className="mt-2 text-sm font-semibold text-stone-600">💡 {q.hint}</div>
        )}
      </motion.div>

      {/* Numpad / Keys */}
      <div className="mt-5 w-full max-w-md">
        {q.mode === "numeric" ? (
          <Numpad onKey={appendKey} onBackspace={backspace} onSubmit={check} disabled={feedback !== "none"} />
        ) : (
          <LetterKeys keys={keys} onKey={appendKey} onBackspace={backspace} onSubmit={check} disabled={feedback !== "none"} />
        )}
      </div>
    </div>
  );
}

interface KeyProps {
  onKey: (k: string) => void;
  onBackspace: () => void;
  onSubmit: () => void;
  disabled?: boolean;
}

function Numpad({ onKey, onBackspace, onSubmit, disabled }: KeyProps) {
  const rows = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    [".", "0", "-"],
  ];
  return (
    <div>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {rows.flat().map((k) => (
          <button
            key={k}
            disabled={disabled}
            onClick={() => onKey(k)}
            className="kz-no-select aspect-[5/3] rounded-2xl bg-white border-4 border-bark/15 shadow-chunky font-display text-3xl text-bark active:translate-y-1 active:shadow-none disabled:opacity-50"
          >
            {k}
          </button>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:gap-3">
        <button
          disabled={disabled}
          onClick={onBackspace}
          className="kz-no-select rounded-2xl bg-rose-200 border-4 border-rose-700/40 shadow-chunky font-display text-xl text-bark py-3 active:translate-y-1 active:shadow-none disabled:opacity-50"
        >
          ⌫ Hapus
        </button>
        <button
          disabled={disabled}
          onClick={onSubmit}
          className="kz-no-select rounded-2xl bg-grass border-4 border-emerald-900/30 shadow-chunky font-display text-xl text-white py-3 active:translate-y-1 active:shadow-none disabled:opacity-50"
        >
          ✓ Cek
        </button>
      </div>
    </div>
  );
}

function LetterKeys({ keys, onKey, onBackspace, onSubmit, disabled }: KeyProps & { keys: string[] }) {
  return (
    <div>
      <div className="flex flex-wrap gap-2 justify-center">
        {keys.map((k, i) => (
          <button
            key={`${k}-${i}`}
            disabled={disabled}
            onClick={() => onKey(k)}
            className="kz-no-select w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white border-4 border-bark/15 shadow-chunky font-display text-2xl text-bark active:translate-y-1 active:shadow-none disabled:opacity-50"
          >
            {k.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        <button
          disabled={disabled}
          onClick={onBackspace}
          className="kz-no-select rounded-2xl bg-rose-200 border-4 border-rose-700/40 shadow-chunky font-display text-xl text-bark py-3 active:translate-y-1 active:shadow-none disabled:opacity-50"
        >
          ⌫ Hapus
        </button>
        <button
          disabled={disabled}
          onClick={onSubmit}
          className="kz-no-select rounded-2xl bg-grass border-4 border-emerald-900/30 shadow-chunky font-display text-xl text-white py-3 active:translate-y-1 active:shadow-none disabled:opacity-50"
        >
          ✓ Cek
        </button>
      </div>
    </div>
  );
}

function computeStars(mistakes: number) {
  if (mistakes === 0) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}
