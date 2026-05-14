import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

const PARTS: { name: string; emoji: string; func: string }[] = [
  { name: "Akar", emoji: "🌱", func: "Menyerap air dan unsur hara dari tanah" },
  { name: "Batang", emoji: "🪵", func: "Menopang tumbuhan & mengalirkan air ke daun" },
  { name: "Daun", emoji: "🍃", func: "Tempat fotosintesis menghasilkan makanan" },
  { name: "Bunga", emoji: "🌸", func: "Alat perkembangbiakan tumbuhan" },
  { name: "Buah", emoji: "🍎", func: "Melindungi biji dan menjadi cadangan makanan" },
  { name: "Biji", emoji: "🌰", func: "Bakal calon tumbuhan baru" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function build(): QuizQuestion[] {
  const picks = shuffle(PARTS).slice(0, 5);
  return picks.map((p, i) => {
    const distractors = shuffle(PARTS.filter((x) => x.name !== p.name).map((x) => x.func)).slice(0, 3);
    const opts = shuffle([p.func, ...distractors]);
    return {
      id: `pp-${i}`,
      hero: (
        <div className="text-center">
          <div className="text-7xl">{p.emoji}</div>
          <div className="font-display text-2xl text-bark mt-1">{p.name}</div>
        </div>
      ),
      prompt: <span>Apa fungsi <b>{p.name}</b> pada tumbuhan?</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(p.func),
    };
  });
}

export function PlantParts() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="plant-parts"
      title="Bagian Tumbuhan"
      tutorial={<>Tumbuhan punya bagian-bagian dengan fungsinya. Cocokkan bagian dengan fungsinya!</>}
      questions={questions}
    />
  );
}
