import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";
import { useKidStore } from "@/store/kidStore";
import { buildTimelineRounds, type TimelineRound } from "@/data/sdContent/sejarah";

export function TimelineSort() {
  const game = getGame("timeline-sort")!;
  const island = getIsland(game.islandId)!;
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const rounds = useMemo(() => buildTimelineRounds(ageGroup), [ageGroup]);

  return (
    <GameShell
      gameId="timeline-sort"
      island={island}
      title={game.title}
      tutorial={
        <>
          Klik peristiwa sejarah dari yang <b>paling awal</b> ke yang paling baru. Lihat tahunnya untuk membantu!
        </>
      }
    >
      {(p) => <Stage {...p} rounds={rounds} />}
    </GameShell>
  );
}

function Stage({
  finish,
  onCorrect,
  onWrong,
  setProgress,
  rounds,
}: GameShellChildProps & { rounds: TimelineRound[] }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);

  const round = rounds[roundIdx];

  function pickEvent(title: string) {
    const expected = round.correctOrder[picked.length];
    if (title === expected) {
      onCorrect();
      const newPicked = [...picked, title];
      setPicked(newPicked);
      setScore((s) => s + 100);
      if (newPicked.length === round.correctOrder.length) {
        const nextRound = roundIdx + 1;
        setProgress((nextRound) / rounds.length);
        if (nextRound >= rounds.length) {
          const stars = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
          setTimeout(() => finish({ stars, score: score + 100 }), 700);
        } else {
          setTimeout(() => {
            setRoundIdx(nextRound);
            setPicked([]);
          }, 700);
        }
      }
    } else {
      onWrong();
      setMistakes((m) => m + 1);
    }
  }

  if (!round) return null;

  const remaining = round.events.filter((e) => !picked.includes(e.title));

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-3 font-bold text-stone-700">
        Babak {roundIdx + 1} / {rounds.length}
        {mistakes > 0 && <span className="ml-2 text-rose-500">❌ {mistakes}</span>}
      </div>

      {/* Sequence so far */}
      <div className="bg-cream border-4 border-bark/15 rounded-3xl p-3 mb-4">
        <div className="text-sm font-bold text-stone-700 mb-2">Urutan kamu:</div>
        <div className="flex flex-col gap-2">
          <AnimatePresence>
            {picked.map((title, i) => {
              const evt = round.events.find((e) => e.title === title)!;
              return (
                <motion.div
                  key={title}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="flex items-center gap-3 bg-grass/30 border-2 border-emerald-700 rounded-2xl px-3 py-2"
                >
                  <div className="font-display text-bark text-lg w-6 text-center">{i + 1}</div>
                  <div className="text-2xl">{evt.emoji}</div>
                  <div className="flex-1">
                    <div className="font-display text-bark text-base">{evt.title}</div>
                    <div className="text-xs font-bold text-stone-700">{evt.date ?? evt.year}</div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          {Array.from({ length: round.correctOrder.length - picked.length }).map((_, i) => (
            <div
              key={`empty-${i}`}
              className={clsx(
                "h-12 rounded-2xl border-2 border-dashed flex items-center px-3 font-bold text-stone-400",
                i === 0 ? "border-amber-500 bg-sun/10" : "border-stone-300"
              )}
            >
              {i === 0 ? "→ Pilih peristiwa berikutnya" : "..."}
            </div>
          ))}
        </div>
      </div>

      {/* Pool of remaining events */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {remaining.map((e) => (
          <motion.button
            key={e.title}
            whileTap={{ scale: 0.97 }}
            onClick={() => pickEvent(e.title)}
            className="kz-no-select bg-white border-4 border-bark/20 rounded-3xl p-3 shadow-chunky text-left active:translate-y-1 active:shadow-none"
          >
            <div className="flex items-start gap-3">
              <div className="text-3xl">{e.emoji}</div>
              <div className="flex-1">
                <div className="font-display text-base text-bark">{e.title}</div>
                <div className="text-xs font-bold text-cherry">{e.date ?? e.year}</div>
                <div className="text-xs text-stone-600 mt-1">{e.desc}</div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
