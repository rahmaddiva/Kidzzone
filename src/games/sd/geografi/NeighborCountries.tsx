import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface Country {
  name: string;
  capital: string;
  flag: string;
  fact: string;
}

const ASEAN: Country[] = [
  { name: "Malaysia", capital: "Kuala Lumpur", flag: "🇲🇾", fact: "Tetangga utara Indonesia, satu pulau Kalimantan" },
  { name: "Singapura", capital: "Singapura", flag: "🇸🇬", fact: "Negara kota terkecil di ASEAN" },
  { name: "Thailand", capital: "Bangkok", flag: "🇹🇭", fact: "Negeri Gajah Putih, terkenal Tom Yam" },
  { name: "Filipina", capital: "Manila", flag: "🇵🇭", fact: "Kepulauan dengan ribuan pulau di Asia Tenggara" },
  { name: "Brunei Darussalam", capital: "Bandar Seri Begawan", flag: "🇧🇳", fact: "Negara kecil kaya minyak di Kalimantan" },
  { name: "Vietnam", capital: "Hanoi", flag: "🇻🇳", fact: "Berbentuk huruf S panjang, terkenal Pho" },
  { name: "Kamboja", capital: "Phnom Penh", flag: "🇰🇭", fact: "Rumah candi Angkor Wat" },
  { name: "Laos", capital: "Vientiane", flag: "🇱🇦", fact: "Satu-satunya negara ASEAN tanpa laut" },
  { name: "Myanmar", capital: "Naypyidaw", flag: "🇲🇲", fact: "Dulu disebut Burma" },
  { name: "Timor Leste", capital: "Dili", flag: "🇹🇱", fact: "Negara muda, dulu bagian Indonesia" },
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
  const picks = shuffle(ASEAN).slice(0, 6);
  return picks.map((c, i) => {
    const askCapital = i % 2 === 0;
    if (askCapital) {
      const distractors = shuffle(ASEAN.filter((x) => x.capital !== c.capital).map((x) => x.capital)).slice(0, 3);
      const opts = shuffle([c.capital, ...distractors]);
      return {
        id: `nc-${i}`,
        hero: (
          <div className="text-center">
            <div className="text-7xl">{c.flag}</div>
            <div className="font-display text-2xl text-bark mt-1">{c.name}</div>
          </div>
        ),
        prompt: <span>Apa ibukota dari <b>{c.name}</b>?</span>,
        options: opts.map((o) => ({ label: o })),
        correctIndex: opts.indexOf(c.capital),
        explanation: c.fact,
      };
    }
    const distractors = shuffle(ASEAN.filter((x) => x.name !== c.name).map((x) => x.name)).slice(0, 3);
    const opts = shuffle([c.name, ...distractors]);
    return {
      id: `nc-${i}`,
      hero: (
        <div className="text-center">
          <div className="text-stone-700 italic">"{c.fact}"</div>
        </div>
      ),
      prompt: <span>Negara apa ini?</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(c.name),
    };
  });
}

export function NeighborCountries() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="neighbor-countries"
      title="Negara Tetangga"
      tutorial={<>Indonesia punya banyak negara tetangga di Asia Tenggara (ASEAN). Yuk kenalan dengan mereka!</>}
      questions={questions}
    />
  );
}
