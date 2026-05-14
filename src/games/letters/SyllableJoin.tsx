import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface SyllablePair {
  word: string;
  emoji: string;
  syllables: [string, string];
}

const POOL: SyllablePair[] = [
  { word: "BU-KU", emoji: "📚", syllables: ["BU", "KU"] },
  { word: "MA-TA", emoji: "👁️", syllables: ["MA", "TA"] },
  { word: "BA-JU", emoji: "👕", syllables: ["BA", "JU"] },
  { word: "SA-PI", emoji: "🐄", syllables: ["SA", "PI"] },
  { word: "TO-PI", emoji: "🎩", syllables: ["TO", "PI"] },
  { word: "RO-TI", emoji: "🍞", syllables: ["RO", "TI"] },
  { word: "API", emoji: "🔥", syllables: ["A", "PI"] },
  { word: "IBU", emoji: "👩", syllables: ["I", "BU"] },
  { word: "BA-LON", emoji: "🎈", syllables: ["BA", "LON"] },
  { word: "RU-MAH", emoji: "🏠", syllables: ["RU", "MAH"] },
  { word: "KU-DA", emoji: "🐴", syllables: ["KU", "DA"] },
  { word: "DA-SI", emoji: "👔", syllables: ["DA", "SI"] },
  { word: "BO-LA", emoji: "⚽", syllables: ["BO", "LA"] },
  { word: "KU-CING", emoji: "🐱", syllables: ["KU", "CING"] },
  { word: "GA-JAH", emoji: "🐘", syllables: ["GA", "JAH"] },
  { word: "MO-BIL", emoji: "🚗", syllables: ["MO", "BIL"] },
  { word: "PE-PA-YA", emoji: "🍈", syllables: ["PE", "PAYA"] },
  { word: "JA-RUM", emoji: "🪡", syllables: ["JA", "RUM"] },
  { word: "PIN-TU", emoji: "🚪", syllables: ["PIN", "TU"] },
  { word: "ME-JA", emoji: "🪑", syllables: ["ME", "JA"] },
  { word: "KUR-SI", emoji: "🪑", syllables: ["KUR", "SI"] },
  { word: "PE-NA", emoji: "🖊️", syllables: ["PE", "NA"] },
  { word: "TA-NGAN", emoji: "✋", syllables: ["TA", "NGAN"] },
  { word: "KA-KI", emoji: "🦶", syllables: ["KA", "KI"] },
  { word: "BU-NGA", emoji: "🌼", syllables: ["BU", "NGA"] },
  { word: "JE-RUK", emoji: "🍊", syllables: ["JE", "RUK"] },
  { word: "U-LAR", emoji: "🐍", syllables: ["U", "LAR"] },
  { word: "I-KAN", emoji: "🐟", syllables: ["I", "KAN"] },
  { word: "KAM-BING", emoji: "🐐", syllables: ["KAM", "BING"] },
  { word: "PO-HON", emoji: "🌳", syllables: ["PO", "HON"] },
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
  const picks = shuffle(POOL).slice(0, 6);
  return picks.map((p, i) => {
    const correct = p.syllables.join("");
    const otherSyllables = POOL.filter((x) => x.word !== p.word).map((x) => x.syllables.join(""));
    const distractors = shuffle(otherSyllables).slice(0, 3);
    const opts = shuffle([correct, ...distractors]);
    return {
      id: `sj-${i}`,
      hero: <div className="text-7xl text-center">{p.emoji}</div>,
      prompt: <span>Suku kata <b>{p.syllables[0]}</b> + <b>{p.syllables[1]}</b> = ?</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(correct),
    };
  });
}

export function SyllableJoin() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="syllable-join"
      title="Sambung Suku Kata"
      tutorial={<>Lihat dua suku kata, pilih kata yang benar setelah disambung. Lihat gambar untuk bantuan!</>}
      questions={questions}
    />
  );
}
