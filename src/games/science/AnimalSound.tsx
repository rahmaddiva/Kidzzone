import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface AnimalSound {
  emoji: string;
  name: string;
  sound: string;
}

const POOL: AnimalSound[] = [
  { emoji: "🐱", name: "Kucing", sound: "Meong meong" },
  { emoji: "🐶", name: "Anjing", sound: "Guk guk" },
  { emoji: "🐮", name: "Sapi", sound: "Mooo" },
  { emoji: "🐷", name: "Babi", sound: "Oink oink" },
  { emoji: "🐔", name: "Ayam", sound: "Petok petok" },
  { emoji: "🐤", name: "Anak Ayam", sound: "Cit cit" },
  { emoji: "🐸", name: "Katak", sound: "Krok krok" },
  { emoji: "🦆", name: "Bebek", sound: "Kwek kwek" },
  { emoji: "🐑", name: "Domba", sound: "Mbeek" },
  { emoji: "🦁", name: "Singa", sound: "Auuum!" },
  { emoji: "🐺", name: "Serigala", sound: "Auuuu" },
  { emoji: "🐍", name: "Ular", sound: "Sssss" },
  { emoji: "🐎", name: "Kuda", sound: "Hihihi" },
  { emoji: "🐝", name: "Lebah", sound: "Bzzz" },
  { emoji: "🐔", name: "Ayam Jantan", sound: "Kukuruyuk" },
  { emoji: "🦉", name: "Burung Hantu", sound: "Hoo hoo" },
  { emoji: "🦃", name: "Kalkun", sound: "Glug glug" },
  { emoji: "🐘", name: "Gajah", sound: "Brrooot!" },
  { emoji: "🐅", name: "Harimau", sound: "Grrraaau!" },
  { emoji: "🐒", name: "Monyet", sound: "Uu uu aa aa" },
  { emoji: "🐦", name: "Burung", sound: "Cuit cuit" },
  { emoji: "🦃", name: "Burung Pelatuk", sound: "Tok tok tok" },
  { emoji: "🐭", name: "Tikus", sound: "Cit cit" },
  { emoji: "🐧", name: "Penguin", sound: "Kwah kwah" },
  { emoji: "🦊", name: "Rubah", sound: "Yip yip!" },
  { emoji: "🦨", name: "Sigung", sound: "Hisssh" },
  { emoji: "🦅", name: "Elang", sound: "Krieek!" },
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
    const distractors = shuffle(POOL.filter((x) => x.name !== p.name)).slice(0, 3);
    const opts = shuffle([p, ...distractors]);
    return {
      id: `as-${i}`,
      hero: (
        <div className="text-center bg-cream border-2 border-bark/15 rounded-2xl py-4">
          <div className="font-display text-3xl text-cherry">"{p.sound}"</div>
        </div>
      ),
      prompt: <span>Hewan apa yang berbunyi seperti itu?</span>,
      options: opts.map((o) => ({ label: o.name, emoji: o.emoji })),
      correctIndex: opts.findIndex((o) => o.name === p.name),
    };
  });
}

export function AnimalSound() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="animal-sound"
      title="Suara Hewan"
      tutorial={<>Setiap hewan punya suara khas. Tebak hewan apa yang membuat suara itu!</>}
      questions={questions}
    />
  );
}
