import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface Shape {
  name: string;
  emoji: string;
  sides: number;
  desc: string;
}

const SHAPES: Shape[] = [
  { name: "Segitiga", emoji: "🔺", sides: 3, desc: "tiga sisi sama panjang" },
  { name: "Persegi", emoji: "🟦", sides: 4, desc: "empat sisi sama panjang" },
  { name: "Persegi Panjang", emoji: "▭", sides: 4, desc: "dua pasang sisi sama" },
  { name: "Lingkaran", emoji: "⚪", sides: 0, desc: "tidak punya sudut" },
  { name: "Belah Ketupat", emoji: "🔷", sides: 4, desc: "empat sisi miring sama" },
  { name: "Segi Lima", emoji: "⬟", sides: 5, desc: "lima sisi" },
  { name: "Segi Enam", emoji: "⬢", sides: 6, desc: "enam sisi" },
  { name: "Bintang", emoji: "⭐", sides: 10, desc: "bentuk bintang" },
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
  const list: QuizQuestion[] = [];
  const picks = shuffle(SHAPES).slice(0, 6);
  picks.forEach((s, i) => {
    // Question type 1: name from emoji
    if (i % 2 === 0) {
      const distractors = shuffle(SHAPES.filter((x) => x.name !== s.name)).slice(0, 3);
      const opts = shuffle([s, ...distractors]);
      list.push({
        id: `sm-${i}`,
        hero: <div className="text-7xl text-center">{s.emoji}</div>,
        prompt: <span>Apa nama bentuk ini?</span>,
        options: opts.map((o) => ({ label: o.name })),
        correctIndex: opts.findIndex((o) => o.name === s.name),
      });
    } else {
      // Question type 2: count sides
      const correctSides = s.sides;
      const distractors = new Set<number>();
      while (distractors.size < 3) {
        const d = Math.max(0, correctSides + (Math.random() < 0.5 ? -1 : 1) * (Math.floor(Math.random() * 3) + 1));
        if (d !== correctSides) distractors.add(d);
      }
      const opts = shuffle([correctSides, ...Array.from(distractors)]);
      list.push({
        id: `sm-${i}`,
        hero: (
          <div className="text-center">
            <div className="text-7xl">{s.emoji}</div>
            <div className="font-display text-xl text-bark mt-1">{s.name}</div>
          </div>
        ),
        prompt: <span>Berapa jumlah sisi <b>{s.name}</b>?</span>,
        options: opts.map((o) => ({ label: String(o) })),
        correctIndex: opts.indexOf(correctSides),
      });
    }
  });
  return list;
}

export function ShapeMath() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="shape-math"
      title="Geometri"
      tutorial={<>Kenali bentuk geometri dan jumlah sisinya. Lihat gambar dengan baik!</>}
      questions={questions}
    />
  );
}
