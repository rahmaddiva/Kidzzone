import type { AgeGroup } from "@/types";
import type { QuizQuestion } from "@/games/shared/QuizGame";

interface Pattern {
  sequence: (number | string)[];
  next: number | string;
  distractors: (number | string)[];
  rule?: string;
}

const PATTERNS_AWAL: Pattern[] = [
  { sequence: [2, 4, 6, 8, "?"], next: 10, distractors: [9, 12, 16], rule: "Naik 2" },
  { sequence: [5, 10, 15, 20, "?"], next: 25, distractors: [22, 24, 30], rule: "Naik 5" },
  { sequence: [1, 3, 5, 7, "?"], next: 9, distractors: [8, 10, 11], rule: "Bilangan ganjil" },
  { sequence: [10, 20, 30, 40, "?"], next: 50, distractors: [45, 48, 55], rule: "Naik 10" },
  { sequence: [50, 45, 40, 35, "?"], next: 30, distractors: [28, 32, 33], rule: "Turun 5" },
  { sequence: [3, 6, 9, 12, "?"], next: 15, distractors: [13, 14, 18], rule: "Kelipatan 3" },
  { sequence: [4, 8, 12, 16, "?"], next: 20, distractors: [18, 19, 24], rule: "Kelipatan 4" },
  { sequence: ["🔴", "🔵", "🔴", "🔵", "?"], next: "🔴", distractors: ["🔵", "🟢", "🟡"] },
  { sequence: ["⭐", "🌙", "⭐", "🌙", "?"], next: "⭐", distractors: ["🌙", "☀️", "🪐"] },
  { sequence: ["🟦", "🟦", "🔺", "🟦", "🟦", "?"], next: "🔺", distractors: ["🟦", "🟢", "🔶"] },
  { sequence: ["🍎", "🍌", "🍎", "🍌", "?"], next: "🍎", distractors: ["🍌", "🍇", "🍓"] },
  { sequence: ["A", "B", "A", "B", "?"], next: "A", distractors: ["B", "C", "D"] },
  { sequence: ["A", "B", "C", "D", "?"], next: "E", distractors: ["A", "F", "Z"], rule: "Urutan abjad" },
  { sequence: ["🔵", "🟢", "🟡", "🔵", "🟢", "?"], next: "🟡", distractors: ["🔵", "🟢", "🔴"] },
];

const PATTERNS_AKHIR: Pattern[] = [
  { sequence: [3, 6, 12, 24, "?"], next: 48, distractors: [30, 36, 60], rule: "Dikali 2" },
  { sequence: [1, 4, 9, 16, "?"], next: 25, distractors: [20, 24, 36], rule: "Bilangan kuadrat" },
  { sequence: [2, 5, 11, 23, "?"], next: 47, distractors: [35, 46, 50], rule: "x2 + 1" },
  { sequence: [1, 1, 2, 3, 5, "?"], next: 8, distractors: [6, 7, 10], rule: "Fibonacci" },
  { sequence: [100, 90, 81, 73, "?"], next: 66, distractors: [64, 65, 67], rule: "Selisih turun 1" },
  { sequence: [1, 8, 27, 64, "?"], next: 125, distractors: [81, 100, 216], rule: "Bilangan kubik" },
  { sequence: [2, 4, 8, 16, "?"], next: 32, distractors: [20, 24, 30], rule: "Dikali 2" },
  { sequence: [200, 100, 50, 25, "?"], next: 12.5, distractors: [10, 15, 20], rule: "Dibagi 2" },
  { sequence: [3, 7, 15, 31, "?"], next: 63, distractors: [47, 55, 62], rule: "x2 + 1" },
  { sequence: [10, 9, 7, 4, "?"], next: 0, distractors: [1, 2, -1], rule: "Selisih naik 1" },
  { sequence: ["🔴", "🔵", "🟢", "🔴", "🔵", "?"], next: "🟢", distractors: ["🔴", "🔵", "🟡"] },
  { sequence: ["🔺", "🔻", "🔺", "🔺", "🔻", "🔺", "🔺", "🔺", "?"], next: "🔻", distractors: ["🔺", "🔶", "⬛"] },
  { sequence: ["A", "C", "E", "G", "?"], next: "I", distractors: ["H", "J", "K"], rule: "Lewat 1 huruf" },
  { sequence: ["Z", "Y", "X", "W", "?"], next: "V", distractors: ["U", "A", "T"], rule: "Mundur abjad" },
  { sequence: [1, 3, 6, 10, 15, "?"], next: 21, distractors: [18, 20, 25], rule: "Bilangan segitiga (+2,+3,+4...)" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildPatternQuestions(age: AgeGroup): QuizQuestion[] {
  const pool = age === "sd-akhir" ? PATTERNS_AKHIR : PATTERNS_AWAL;
  const picks = shuffle(pool).slice(0, age === "sd-akhir" ? 6 : 5);
  return picks.map((p, i) => {
    const opts = shuffle([p.next, ...p.distractors]);
    return {
      id: `pat-${i}`,
      hero: (
        <div className="flex flex-wrap justify-center gap-2 text-3xl sm:text-4xl">
          {p.sequence.map((s, idx) => (
            <span
              key={idx}
              className={
                "min-w-[3rem] px-2 py-1 rounded-2xl border-2 font-display " +
                (s === "?"
                  ? "bg-sun/30 border-amber-700 text-bark"
                  : "bg-white border-bark/20 text-bark")
              }
            >
              {s}
            </span>
          ))}
        </div>
      ),
      prompt: "Apa yang seharusnya menggantikan '?'",
      options: opts.map((o) => ({ label: String(o) })),
      correctIndex: opts.indexOf(p.next),
      explanation: p.rule ? `Pola: ${p.rule}` : undefined,
    };
  });
}
