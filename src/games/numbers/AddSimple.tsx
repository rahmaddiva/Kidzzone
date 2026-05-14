import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

const FRUITS = ["🍎", "🍌", "🍓", "🍇", "🍊", "🍉"];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function build(): QuizQuestion[] {
  const list: QuizQuestion[] = [];
  for (let i = 0; i < 6; i++) {
    const a = rand(1, 5);
    const b = rand(1, 5);
    const fruit = FRUITS[Math.floor(Math.random() * FRUITS.length)];
    const correct = a + b;
    const distractors = shuffle([
      Math.max(1, correct - 1),
      correct + 1,
      correct + 2,
      Math.max(1, correct - 2),
    ]).slice(0, 3);
    const opts = shuffle([correct, ...distractors]);
    list.push({
      id: `as-${i}`,
      hero: (
        <div className="flex justify-center items-center gap-2 text-3xl sm:text-4xl flex-wrap">
          <span className="bg-cream rounded-2xl border-2 border-bark/15 px-2 py-1">
            {fruit.repeat(a)}
          </span>
          <span className="font-display text-3xl text-cherry">+</span>
          <span className="bg-cream rounded-2xl border-2 border-bark/15 px-2 py-1">
            {fruit.repeat(b)}
          </span>
        </div>
      ),
      prompt: (
        <span>
          {a} + {b} = ?
        </span>
      ),
      options: opts.map((n) => ({ label: String(n) })),
      correctIndex: opts.indexOf(correct),
    });
  }
  return list;
}

export function AddSimple() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="add-simple"
      title="Tambah Sederhana"
      tutorial={<>Hitung jumlah buah di kiri dan kanan, lalu pilih hasil penjumlahannya.</>}
      questions={questions}
    />
  );
}
