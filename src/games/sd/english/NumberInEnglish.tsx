import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

const NUMBERS = [
  { n: 1, en: "one" },
  { n: 2, en: "two" },
  { n: 3, en: "three" },
  { n: 4, en: "four" },
  { n: 5, en: "five" },
  { n: 6, en: "six" },
  { n: 7, en: "seven" },
  { n: 8, en: "eight" },
  { n: 9, en: "nine" },
  { n: 10, en: "ten" },
  { n: 11, en: "eleven" },
  { n: 12, en: "twelve" },
  { n: 15, en: "fifteen" },
  { n: 20, en: "twenty" },
  { n: 30, en: "thirty" },
  { n: 50, en: "fifty" },
  { n: 100, en: "one hundred" },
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
  const picks = shuffle(NUMBERS).slice(0, 6);
  return picks.map((p, i) => {
    const askEn = i % 2 === 0;
    if (askEn) {
      const distractors = shuffle(NUMBERS.filter((x) => x.en !== p.en).map((x) => x.en)).slice(0, 3);
      const opts = shuffle([p.en, ...distractors]);
      return {
        id: `ne-${i}`,
        hero: <div className="text-7xl text-center font-display text-cherry">{p.n}</div>,
        prompt: <span>Bahasa Inggris dari angka <b>{p.n}</b> adalah?</span>,
        options: opts.map((o) => ({ label: o })),
        correctIndex: opts.indexOf(p.en),
      };
    }
    const distractors = shuffle(NUMBERS.filter((x) => x.n !== p.n).map((x) => x.n)).slice(0, 3);
    const opts = shuffle([p.n, ...distractors]);
    return {
      id: `ne-${i}`,
      hero: <div className="text-5xl text-center font-display text-cherry">"{p.en}"</div>,
      prompt: <span>Berapa angkanya?</span>,
      options: opts.map((o) => ({ label: String(o) })),
      correctIndex: opts.indexOf(p.n),
    };
  });
}

export function NumberInEnglish() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="number-in-english"
      title="Angka Inggris"
      tutorial={<>Cocokkan angka dengan kata Bahasa Inggrisnya. <b>1 = one</b>, <b>2 = two</b>, dan seterusnya.</>}
      questions={questions}
    />
  );
}
