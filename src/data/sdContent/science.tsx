import type { AgeGroup } from "@/types";
import type { QuizQuestion } from "@/games/shared/QuizGame";

interface BodyPart {
  organ: string;
  emoji: string;
  function: string;
}

const BODY_PARTS: BodyPart[] = [
  { organ: "Jantung", emoji: "🫀", function: "Memompa darah ke seluruh tubuh" },
  { organ: "Paru-paru", emoji: "🫁", function: "Tempat pertukaran udara saat bernapas" },
  { organ: "Otak", emoji: "🧠", function: "Mengatur pikiran dan gerakan tubuh" },
  { organ: "Lambung", emoji: "🥣", function: "Mencerna makanan menjadi sari makanan" },
  { organ: "Mata", emoji: "👁️", function: "Untuk melihat" },
  { organ: "Telinga", emoji: "👂", function: "Untuk mendengar" },
  { organ: "Hidung", emoji: "👃", function: "Untuk mencium dan bernapas" },
  { organ: "Ginjal", emoji: "🫘", function: "Menyaring darah dan membuat urine" },
  { organ: "Tulang", emoji: "🦴", function: "Menopang tubuh agar bisa berdiri" },
  { organ: "Kulit", emoji: "🤲", function: "Pelindung tubuh & merasakan sentuhan" },
  { organ: "Lidah", emoji: "👅", function: "Untuk merasakan rasa makanan" },
  { organ: "Hati", emoji: "🫂", function: "Membersihkan racun dalam darah" },
  { organ: "Usus", emoji: "🌀", function: "Menyerap sari makanan" },
  { organ: "Otot", emoji: "💪", function: "Menggerakkan tulang dan tubuh" },
  { organ: "Gigi", emoji: "🦷", function: "Mengunyah dan menghaluskan makanan" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildBodyPartsQuestions(age: AgeGroup): QuizQuestion[] {
  const count = age === "sd-akhir" ? 8 : 6;
  const picks = shuffle(BODY_PARTS).slice(0, count);
  return picks.map((p, i) => {
    const distractors = shuffle(BODY_PARTS.filter((x) => x.organ !== p.organ)).slice(0, 3);
    const opts = shuffle([p, ...distractors]);
    return {
      id: `bp-${i}`,
      hero: <div className="text-7xl text-center">{p.emoji}</div>,
      prompt: (
        <span>
          Apa fungsi <b>{p.organ}</b>?
        </span>
      ),
      options: opts.map((o) => ({ label: o.function })),
      correctIndex: opts.indexOf(p),
    };
  });
}
