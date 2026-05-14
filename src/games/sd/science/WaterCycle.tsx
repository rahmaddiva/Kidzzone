import { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";

interface Stage {
  id: string;
  emoji: string;
  label: string;
  desc: string;
}

const STAGES: Stage[] = [
  { id: "evap", emoji: "☀️", label: "Penguapan", desc: "Matahari memanaskan air sehingga menguap" },
  { id: "cond", emoji: "☁️", label: "Kondensasi", desc: "Uap air berkumpul jadi awan" },
  { id: "precip", emoji: "🌧️", label: "Presipitasi", desc: "Awan menjatuhkan hujan ke bumi" },
  { id: "collect", emoji: "🌊", label: "Pengumpulan", desc: "Air hujan mengalir kembali ke laut & sungai" },
];

const CORRECT_ORDER = STAGES.map((s) => s.id);

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function WaterCycle() {
  const game = getGame("water-cycle")!;
  const island = getIsland(game.islandId)!;
  return (
    <GameShell
      gameId="water-cycle"
      island={island}
      title={game.title}
      tutorial={
        <>
          Susun urutan siklus air dari awal ke akhir: <b>matahari memanaskan air</b> → <b>uap jadi awan</b> → <b>hujan</b> → <b>air kembali ke laut</b>.
        </>
      }
    >
      {(p) => <Stage1 {...p} />}
    </GameShell>
  );
}

function Stage1({ finish, onCorrect, onWrong, setProgress }: GameShellChildProps) {
  const [pool, setPool] = useState<Stage[]>(() => shuffle(STAGES));
  const [order, setOrder] = useState<Stage[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  function pick(s: Stage) {
    if (done) return;
    const expected = CORRECT_ORDER[order.length];
    if (s.id === expected) {
      onCorrect();
      const newOrder = [...order, s];
      setOrder(newOrder);
      setPool(pool.filter((x) => x.id !== s.id));
      const newScore = score + 100;
      setScore(newScore);
      setProgress(newOrder.length / STAGES.length);
      if (newOrder.length === STAGES.length) {
        setDone(true);
        const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
        setTimeout(() => finish({ stars, score: newScore }), 700);
      }
    } else {
      onWrong();
      setMistakes((m) => m + 1);
    }
  }

  function reset() {
    if (done) return;
    setPool(shuffle(STAGES));
    setOrder([]);
    setProgress(0);
  }

  return (
    <div className="flex flex-col items-center max-w-xl mx-auto">
      <div className="font-bold text-stone-700 mb-3">
        Pilih tahap selanjutnya {order.length + 1} / {STAGES.length}
        {mistakes > 0 && <span className="ml-2 text-rose-500">❌ {mistakes}</span>}
      </div>

      {/* Progress visual */}
      <div className="w-full bg-white border-4 border-bark/15 rounded-3xl shadow-soft p-4 mb-4">
        <div className="grid grid-cols-4 gap-2">
          {STAGES.map((s, i) => {
            const placed = order[i];
            const isCurrent = !placed && i === order.length;
            return (
              <div
                key={s.id}
                className={clsx(
                  "aspect-square rounded-2xl border-4 flex flex-col items-center justify-center p-1 transition",
                  placed && "bg-grass/30 border-emerald-700",
                  isCurrent && "bg-sun/30 border-amber-700 animate-pulse",
                  !placed && !isCurrent && "bg-stone-100 border-stone-300"
                )}
              >
                {placed ? (
                  <>
                    <div className="text-3xl">{placed.emoji}</div>
                    <div className="text-[10px] sm:text-xs font-bold text-bark text-center mt-1">
                      {placed.label}
                    </div>
                  </>
                ) : (
                  <span className="font-display text-3xl text-stone-400">{i + 1}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Pool of remaining stages */}
      <div className="grid grid-cols-2 gap-3 w-full">
        {pool.map((s) => (
          <motion.button
            key={s.id}
            whileTap={{ scale: 0.97 }}
            onClick={() => pick(s)}
            className="kz-no-select bg-white border-4 border-bark/20 rounded-3xl p-4 shadow-chunky text-left active:translate-y-1 active:shadow-none"
          >
            <div className="flex items-center gap-3">
              <div className="text-4xl">{s.emoji}</div>
              <div>
                <div className="font-display text-lg text-bark">{s.label}</div>
                <div className="text-xs text-stone-600">{s.desc}</div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {pool.length > 0 && mistakes >= 3 && !done && (
        <button
          onClick={reset}
          className="mt-4 text-sm font-bold text-stone-600 underline"
        >
          Mulai ulang urutan
        </button>
      )}
    </div>
  );
}
