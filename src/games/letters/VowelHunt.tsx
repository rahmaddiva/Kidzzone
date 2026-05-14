import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface VowelWord {
  word: string;
  emoji: string;
  /** indeks vokal yang dihilangkan */
  hideAt: number;
}

const POOL: VowelWord[] = [
  { word: "APEL", emoji: "🍎", hideAt: 0 },
  { word: "BOLA", emoji: "⚽", hideAt: 1 },
  { word: "TOPI", emoji: "🎩", hideAt: 1 },
  { word: "MATA", emoji: "👁️", hideAt: 1 },
  { word: "BAJU", emoji: "👕", hideAt: 1 },
  { word: "RUMAH", emoji: "🏠", hideAt: 1 },
  { word: "BUKU", emoji: "📚", hideAt: 1 },
  { word: "KUDA", emoji: "🐴", hideAt: 1 },
  { word: "ROTI", emoji: "🍞", hideAt: 1 },
  { word: "SAPI", emoji: "🐄", hideAt: 1 },
  { word: "IKAN", emoji: "🐟", hideAt: 0 },
  { word: "ULAR", emoji: "🐍", hideAt: 0 },
  { word: "EMBER", emoji: "🪣", hideAt: 0 },
  { word: "ANAK", emoji: "🧒", hideAt: 0 },
  { word: "GAJAH", emoji: "🐘", hideAt: 1 },
  { word: "JERUK", emoji: "🍊", hideAt: 1 },
  { word: "MEJA", emoji: "🪑", hideAt: 1 },
  { word: "KURSI", emoji: "🪑", hideAt: 3 },
  { word: "PINTU", emoji: "🚪", hideAt: 4 },
  { word: "BUNGA", emoji: "🌼", hideAt: 1 },
  { word: "AYAM", emoji: "🐔", hideAt: 0 },
  { word: "ITIK", emoji: "🦆", hideAt: 0 },
  { word: "OBAT", emoji: "💊", hideAt: 0 },
  { word: "API", emoji: "🔥", hideAt: 0 },
  { word: "ARI", emoji: "👶", hideAt: 0 },
  { word: "IBU", emoji: "👩", hideAt: 2 },
  { word: "AYAH", emoji: "👨", hideAt: 0 },
  { word: "DASI", emoji: "👔", hideAt: 1 },
  { word: "POHON", emoji: "🌳", hideAt: 1 },
  { word: "PENA", emoji: "🖊️", hideAt: 1 },
];

const VOWELS = ["A", "I", "U", "E", "O"];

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
    const target = p.word[p.hideAt];
    const masked =
      p.word.substring(0, p.hideAt) + "_" + p.word.substring(p.hideAt + 1);
    const distractors = shuffle(VOWELS.filter((v) => v !== target)).slice(0, 3);
    const opts = shuffle([target, ...distractors]);
    return {
      id: `vh-${i}`,
      hero: <div className="text-7xl text-center">{p.emoji}</div>,
      prompt: (
        <span>
          Vokal mana yang hilang dari <b className="tracking-widest text-cherry">{masked}</b>?
        </span>
      ),
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(target),
    };
  });
}

export function VowelHunt() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="vowel-hunt"
      title="Buru Vokal"
      tutorial={<>Ada huruf vokal yang hilang dari kata. Tebak huruf vokalnya: A, I, U, E, atau O.</>}
      questions={questions}
    />
  );
}
