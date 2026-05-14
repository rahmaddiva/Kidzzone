import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";
import { useKidStore } from "@/store/kidStore";
import type { AgeGroup } from "@/types";

const TOTAL_TIME = 60; // detik

interface QuickQ {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildPool(age: AgeGroup): () => QuickQ {
  const generators: Array<() => QuickQ> = [];

  // Math
  if (age === "sd-akhir") {
    generators.push(() => {
      const a = rand(11, 30);
      const b = rand(2, 9);
      const ans = a * b;
      return mkChoice(`${a} × ${b}`, ans, [ans + b, ans - a, ans + a]);
    });
    generators.push(() => {
      const c = rand(2, 9);
      const b = rand(2, 9);
      const a = b * c;
      return mkChoice(`${a} ÷ ${b}`, c, [c + 1, c - 1, b]);
    });
  } else {
    generators.push(() => {
      const a = rand(10, 50);
      const b = rand(2, 30);
      const ans = a + b;
      return mkChoice(`${a} + ${b}`, ans, [ans + 1, ans - 1, ans + 10]);
    });
    generators.push(() => {
      const a = rand(20, 50);
      const b = rand(2, a - 1);
      const ans = a - b;
      return mkChoice(`${a} − ${b}`, ans, [ans + 1, ans - 1, ans + 10]);
    });
    generators.push(() => {
      const a = rand(2, 9);
      const b = rand(2, 9);
      const ans = a * b;
      return mkChoice(`${a} × ${b}`, ans, [ans + 1, ans + b, ans - a]);
    });
  }

  // GK
  const GK_POOL: QuickQ[] = [
    { id: "gk-1", prompt: "Ibukota Indonesia?", options: ["Bandung", "Surabaya", "Jakarta", "Medan"], correctIndex: 2 },
    { id: "gk-2", prompt: "Bahasa nasional kita?", options: ["Indonesia", "Inggris", "Jawa", "Sunda"], correctIndex: 0 },
    { id: "gk-3", prompt: "Tanggal proklamasi?", options: ["17 Agustus", "10 November", "1 Juni", "28 Oktober"], correctIndex: 0 },
    { id: "gk-4", prompt: "Lambang negara kita?", options: ["Garuda", "Merah Putih", "Burung Merpati", "Singa"], correctIndex: 0 },
    { id: "gk-5", prompt: "Mata uang Indonesia?", options: ["Dollar", "Rupiah", "Yen", "Ringgit"], correctIndex: 1 },
    { id: "gk-6", prompt: "Presiden pertama RI?", options: ["Sudirman", "Kartini", "Soekarno", "Hatta"], correctIndex: 2 },
    { id: "gk-7", prompt: "Lagu kebangsaan?", options: ["Garuda Pancasila", "Indonesia Raya", "Bagimu Negeri", "Halo-Halo Bandung"], correctIndex: 1 },
    { id: "gk-8", prompt: "Hari Kartini diperingati setiap?", options: ["20 Mei", "21 April", "10 November", "17 Agustus"], correctIndex: 1 },
    { id: "gk-9", prompt: "Berapa sila Pancasila?", options: ["3", "4", "5", "6"], correctIndex: 2 },
    { id: "gk-10", prompt: "Pulau terbesar di Indonesia?", options: ["Jawa", "Kalimantan", "Sumatera", "Sulawesi"], correctIndex: 1 },
    { id: "gk-11", prompt: "Hewan khas Komodo dari?", options: ["Sumatera", "Bali", "NTT", "Papua"], correctIndex: 2 },
    { id: "gk-12", prompt: "Planet ke-3 dari Matahari?", options: ["Mars", "Bumi", "Venus", "Yupiter"], correctIndex: 1 },
    { id: "gk-13", prompt: "Berapa hari dalam seminggu?", options: ["5", "6", "7", "8"], correctIndex: 2 },
    { id: "gk-14", prompt: "Air mendidih di suhu?", options: ["50°C", "100°C", "200°C", "37°C"], correctIndex: 1 },
    { id: "gk-15", prompt: "Warna pelangi paling atas?", options: ["Merah", "Ungu", "Kuning", "Biru"], correctIndex: 0 },
    { id: "gk-16", prompt: "Hewan ovipar berkembang biak dengan?", options: ["Beranak", "Bertelur", "Membelah diri", "Bertunas"], correctIndex: 1 },
    { id: "gk-17", prompt: "Burung Garuda memegang slogan?", options: ["Merdeka atau Mati", "Bhinneka Tunggal Ika", "Bersatu Kita Teguh", "Bagimu Negeri"], correctIndex: 1 },
    { id: "gk-18", prompt: "Bumi berputar mengelilingi?", options: ["Bulan", "Matahari", "Mars", "Bintang"], correctIndex: 1 },
    { id: "gk-19", prompt: "Ibukota Jawa Barat?", options: ["Bandung", "Bogor", "Bekasi", "Cirebon"], correctIndex: 0 },
    { id: "gk-20", prompt: "Apa nama tarian dari Aceh?", options: ["Saman", "Kecak", "Jaipong", "Pendet"], correctIndex: 0 },
  ];
  GK_POOL.forEach((q) => generators.push(() => ({ ...q, options: [...q.options] })));

  return () => generators[Math.floor(Math.random() * generators.length)]();
}

function mkChoice(prompt: string, correct: number, distractors: number[]): QuickQ {
  const opts = shuffle([correct, ...distractors.filter((d) => d !== correct).slice(0, 3)]);
  return {
    id: `q-${prompt}-${Math.random().toString(36).slice(2, 6)}`,
    prompt,
    options: opts.map(String),
    correctIndex: opts.indexOf(correct),
  };
}

export function SpeedQuiz() {
  const game = getGame("speed-quiz")!;
  const island = getIsland(game.islandId)!;
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const generator = useMemo(() => buildPool(ageGroup), [ageGroup]);

  return (
    <GameShell
      gameId="speed-quiz"
      island={island}
      title={game.title}
      tutorial={
        <>
          Jawab sebanyak mungkin dalam <b>60 detik</b>! Soalnya campuran matematika dan pengetahuan umum. Salah tidak mengurangi waktu, tapi tidak dapat poin.
        </>
      }
    >
      {(p) => <Stage {...p} generator={generator} />}
    </GameShell>
  );
}

function Stage({ finish, onCorrect, onWrong, setProgress, generator }: GameShellChildProps & { generator: () => QuickQ }) {
  const [q, setQ] = useState<QuickQ>(() => generator());
  const [time, setTime] = useState(TOTAL_TIME);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    setProgress(0);
    const start = performance.now();
    const tick = setInterval(() => {
      const elapsed = (performance.now() - start) / 1000;
      const remaining = Math.max(0, TOTAL_TIME - elapsed);
      setTime(remaining);
      setProgress((TOTAL_TIME - remaining) / TOTAL_TIME);
      if (remaining <= 0 && !finishedRef.current) {
        finishedRef.current = true;
        clearInterval(tick);
      }
    }, 100);
    return () => clearInterval(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Watch for time = 0 in a separate effect to avoid stale closure
  useEffect(() => {
    if (time <= 0 && !finishedRef.current) {
      finishedRef.current = true;
    }
    if (time <= 0) {
      // delay finishing slightly so feedback shows
      const t = setTimeout(() => {
        const stars = correct >= 15 ? 3 : correct >= 8 ? 2 : 1;
        finish({ stars, score });
      }, 600);
      return () => clearTimeout(t);
    }
  }, [time, correct, score, finish]);

  function pick(i: number) {
    if (picked !== null || time <= 0) return;
    setPicked(i);
    if (i === q.correctIndex) {
      onCorrect();
      setCorrect((c) => c + 1);
      setScore((s) => s + 50);
    } else {
      onWrong();
      setWrong((w) => w + 1);
    }
    setTimeout(() => {
      setPicked(null);
      setQ(generator());
    }, 350);
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Timer */}
      <div className="flex items-center justify-between mb-3">
        <div
          className={clsx(
            "font-display text-3xl",
            time <= 10 ? "text-rose-600 animate-pulse" : "text-bark"
          )}
        >
          ⏱ {Math.ceil(time)}s
        </div>
        <div className="text-sm font-bold text-stone-700">
          ✓ {correct} · ✗ {wrong} · 💯 {score}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          className="bg-white border-4 border-bark/15 rounded-3xl shadow-soft p-5 sm:p-6 text-center"
        >
          <div className="font-display text-2xl sm:text-3xl text-bark">{q.prompt}</div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correctIndex;
          const isPicked = picked === i;
          return (
            <motion.button
              key={`${q.id}-${i}`}
              whileTap={{ scale: 0.97 }}
              onClick={() => pick(i)}
              disabled={picked !== null || time <= 0}
              className={clsx(
                "kz-no-select rounded-2xl border-4 px-3 py-3 font-display text-xl shadow-chunky transition",
                picked !== null && isCorrect && "bg-grass/40 border-emerald-700 text-bark",
                picked !== null && !isCorrect && isPicked && "bg-rose-300 border-rose-700 text-bark",
                picked === null && "bg-white border-bark/20 text-bark hover:bg-cream"
              )}
            >
              {opt}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
