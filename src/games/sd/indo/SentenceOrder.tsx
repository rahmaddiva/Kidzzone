import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";

interface Sentence {
  words: string[];
  correctOrder: string[];
}

const POOL: Sentence[] = [
  { words: ["pergi", "saya", "ke", "sekolah"], correctOrder: ["saya", "pergi", "ke", "sekolah"] },
  { words: ["bermain", "anak", "di", "taman"], correctOrder: ["anak", "bermain", "di", "taman"] },
  { words: ["membaca", "buku", "Ibu", "tebal"], correctOrder: ["Ibu", "membaca", "buku", "tebal"] },
  { words: ["matahari", "terbit", "di", "timur"], correctOrder: ["matahari", "terbit", "di", "timur"] },
  { words: ["makan", "kucing", "ikan", "itu"], correctOrder: ["kucing", "itu", "makan", "ikan"] },
  { words: ["di", "burung", "terbang", "langit"], correctOrder: ["burung", "terbang", "di", "langit"] },
  { words: ["belajar", "Andi", "matematika", "rajin"], correctOrder: ["Andi", "rajin", "belajar", "matematika"] },
  { words: ["sangat", "lezat", "kue", "ini"], correctOrder: ["kue", "ini", "sangat", "lezat"] },
  // Tambahan
  { words: ["bunga", "indah", "mekar", "itu"], correctOrder: ["bunga", "itu", "mekar", "indah"] },
  { words: ["sepedanya", "Ali", "naik", "ke", "sekolah"], correctOrder: ["Ali", "naik", "sepedanya", "ke", "sekolah"] },
  { words: ["hujan", "turun", "deras", "kemarin"], correctOrder: ["hujan", "turun", "deras", "kemarin"] },
  { words: ["adik", "lucu", "tertawa", "saya"], correctOrder: ["adik", "saya", "tertawa", "lucu"] },
  { words: ["di", "gunung", "tinggi", "berdiri", "puncak"], correctOrder: ["gunung", "tinggi", "berdiri", "di", "puncak"] },
  { words: ["surat", "menulis", "Sari", "untuk", "nenek"], correctOrder: ["Sari", "menulis", "surat", "untuk", "nenek"] },
  { words: ["bekal", "membawa", "saya", "nasi", "goreng"], correctOrder: ["saya", "membawa", "bekal", "nasi", "goreng"] },
  { words: ["di", "ikan", "berenang", "akuarium"], correctOrder: ["ikan", "berenang", "di", "akuarium"] },
  { words: ["bola", "menendang", "Doni", "dengan", "kuat"], correctOrder: ["Doni", "menendang", "bola", "dengan", "kuat"] },
  { words: ["pagi", "sangat", "udara", "ini", "sejuk"], correctOrder: ["udara", "pagi", "ini", "sangat", "sejuk"] },
  { words: ["kakek", "ke", "berkebun", "pergi"], correctOrder: ["kakek", "pergi", "berkebun"] },
  { words: ["pelangi", "muncul", "setelah", "hujan"], correctOrder: ["pelangi", "muncul", "setelah", "hujan"] },
  { words: ["bersih", "menyapu", "halaman", "Budi"], correctOrder: ["Budi", "menyapu", "halaman", "bersih"] },
  { words: ["tertidur", "kucingnya", "lelah", "sangat"], correctOrder: ["kucingnya", "tertidur", "sangat", "lelah"] },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function SentenceOrder() {
  const game = getGame("sentence-order")!;
  const island = getIsland(game.islandId)!;
  const rounds = useMemo(() => shuffle(POOL).slice(0, 5), []);
  return (
    <GameShell
      gameId="sentence-order"
      island={island}
      title={game.title}
      tutorial={<>Klik kata-kata sesuai urutan yang benar agar membentuk <b>kalimat yang baik</b>.</>}
    >
      {(p) => <Stage {...p} rounds={rounds} />}
    </GameShell>
  );
}

function Stage({ finish, onCorrect, onWrong, setProgress, rounds }: GameShellChildProps & { rounds: Sentence[] }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const round = rounds[idx];

  function pickWord(wordIdx: number) {
    const word = round.words[wordIdx];
    const expected = round.correctOrder[picked.length];
    if (word === expected) {
      onCorrect();
      const newPicked = [...picked, wordIdx];
      setPicked(newPicked);
      setScore((s) => s + 50);
      if (newPicked.length === round.correctOrder.length) {
        const next = idx + 1;
        setProgress(next / rounds.length);
        if (next >= rounds.length) {
          const stars = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
          setTimeout(() => finish({ stars, score: score + 50 }), 600);
        } else {
          setTimeout(() => {
            setIdx(next);
            setPicked([]);
          }, 600);
        }
      }
    } else {
      onWrong();
      setMistakes((m) => m + 1);
    }
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="text-center mb-3 font-bold text-stone-700">
        Kalimat {idx + 1} / {rounds.length}
        {mistakes > 0 && <span className="ml-2 text-rose-500">❌ {mistakes}</span>}
      </div>

      {/* Sentence preview */}
      <div className="bg-cream border-4 border-bark/15 rounded-3xl p-4 mb-4 min-h-[80px]">
        <div className="text-xs font-bold text-stone-500 mb-1">Kalimatmu:</div>
        <div className="flex flex-wrap gap-2 items-center">
          {picked.map((i) => (
            <motion.span
              key={`${idx}-${i}`}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              className="bg-grass/30 border-2 border-emerald-700 rounded-2xl px-3 py-1 font-display text-bark text-lg"
            >
              {round.words[i]}
            </motion.span>
          ))}
          {picked.length < round.correctOrder.length && (
            <span className="text-stone-400 italic">...</span>
          )}
        </div>
      </div>

      {/* Word choices */}
      <div className="flex flex-wrap gap-2 justify-center">
        {round.words.map((w, i) => {
          const used = picked.includes(i);
          return (
            <button
              key={i}
              disabled={used}
              onClick={() => pickWord(i)}
              className={clsx(
                "kz-no-select rounded-2xl border-4 px-4 py-3 font-display text-lg shadow-chunky",
                used ? "opacity-30 bg-stone-100 border-stone-300" : "bg-white border-bark/20 text-bark active:translate-y-1 active:shadow-none"
              )}
            >
              {w}
            </button>
          );
        })}
      </div>
    </div>
  );
}
