import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface MixRule {
  a: { name: string; emoji: string };
  b: { name: string; emoji: string };
  result: { name: string; emoji: string };
}

const MIXES: MixRule[] = [
  { a: { name: "Merah", emoji: "🔴" }, b: { name: "Kuning", emoji: "🟡" }, result: { name: "Oranye", emoji: "🟠" } },
  { a: { name: "Biru", emoji: "🔵" }, b: { name: "Kuning", emoji: "🟡" }, result: { name: "Hijau", emoji: "🟢" } },
  { a: { name: "Merah", emoji: "🔴" }, b: { name: "Biru", emoji: "🔵" }, result: { name: "Ungu", emoji: "🟣" } },
  { a: { name: "Putih", emoji: "⚪" }, b: { name: "Hitam", emoji: "⚫" }, result: { name: "Abu-abu", emoji: "🩶" } },
  { a: { name: "Merah", emoji: "🔴" }, b: { name: "Putih", emoji: "⚪" }, result: { name: "Pink", emoji: "🩷" } },
  { a: { name: "Kuning", emoji: "🟡" }, b: { name: "Putih", emoji: "⚪" }, result: { name: "Krem", emoji: "🟫" } },
  // Tambahan
  { a: { name: "Biru", emoji: "🔵" }, b: { name: "Putih", emoji: "⚪" }, result: { name: "Biru muda", emoji: "🟦" } },
  { a: { name: "Hijau", emoji: "🟢" }, b: { name: "Kuning", emoji: "🟡" }, result: { name: "Hijau muda", emoji: "🟩" } },
  { a: { name: "Merah", emoji: "🔴" }, b: { name: "Hitam", emoji: "⚫" }, result: { name: "Merah marun", emoji: "🟥" } },
  { a: { name: "Biru", emoji: "🔵" }, b: { name: "Hitam", emoji: "⚫" }, result: { name: "Biru tua", emoji: "🟦" } },
  { a: { name: "Hijau", emoji: "🟢" }, b: { name: "Hitam", emoji: "⚫" }, result: { name: "Hijau tua", emoji: "🟩" } },
  { a: { name: "Oranye", emoji: "🟠" }, b: { name: "Putih", emoji: "⚪" }, result: { name: "Oranye muda", emoji: "🍑" } },
  { a: { name: "Ungu", emoji: "🟣" }, b: { name: "Putih", emoji: "⚪" }, result: { name: "Lavender", emoji: "🟪" } },
  { a: { name: "Merah", emoji: "🔴" }, b: { name: "Hijau", emoji: "🟢" }, result: { name: "Coklat", emoji: "🟫" } },
  { a: { name: "Kuning", emoji: "🟡" }, b: { name: "Hitam", emoji: "⚫" }, result: { name: "Kuning gelap", emoji: "🟨" } },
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
  const picks = shuffle(MIXES).slice(0, 5);
  return picks.map((m, i) => {
    const correct = m.result.name;
    const distractors = shuffle(MIXES.filter((x) => x.result.name !== correct).map((x) => x.result.name))
      .slice(0, 3);
    const opts = shuffle([correct, ...distractors]);
    return {
      id: `cm-${i}`,
      hero: (
        <div className="flex items-center justify-center gap-3 text-5xl">
          <span>{m.a.emoji}</span>
          <span className="text-cherry font-display text-3xl">+</span>
          <span>{m.b.emoji}</span>
          <span className="text-cherry font-display text-3xl">=</span>
          <span className="text-stone-300">?</span>
        </div>
      ),
      prompt: (
        <span>
          Warna apa hasil <b>{m.a.name}</b> + <b>{m.b.name}</b>?
        </span>
      ),
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(correct),
    };
  });
}

export function ColorMix() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="color-mix"
      title="Campur Warna"
      tutorial={<>Warna bisa dicampur jadi warna baru. Tebak hasil campurannya!</>}
      questions={questions}
    />
  );
}
