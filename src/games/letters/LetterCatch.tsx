import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";

interface FallingItem {
  id: number;
  letter: string;
  x: number; // 0..1 of stage width
  startTs: number;
  duration: number; // ms to reach bottom
  isTarget: boolean;
}

const ALL_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const STAGE_HEIGHT = 380;
const TOTAL_TARGETS = 8;

function randomLetter(exclude: string) {
  let l = ALL_LETTERS[Math.floor(Math.random() * ALL_LETTERS.length)];
  while (l === exclude) {
    l = ALL_LETTERS[Math.floor(Math.random() * ALL_LETTERS.length)];
  }
  return l;
}

export function LetterCatch() {
  const game = getGame("letter-catch")!;
  const island = getIsland(game.islandId)!;

  return (
    <GameShell
      gameId="letter-catch"
      island={island}
      title={game.title}
      tutorial={
        <>
          Tangkap huruf <b>yang sama</b> dengan huruf di atas dengan menyentuhnya. Hindari yang lain!
        </>
      }
    >
      {(props) => <Stage {...props} />}
    </GameShell>
  );
}

function Stage({ finish, onCorrect, onWrong, setProgress }: GameShellChildProps) {
  const [target, setTarget] = useState(() => randomLetter(""));
  const [items, setItems] = useState<FallingItem[]>([]);
  const [caught, setCaught] = useState(0);
  const [missed, setMissed] = useState(0);
  const [score, setScore] = useState(0);
  const idRef = useRef(1);
  const finishedRef = useRef(false);

  // Spawner
  useEffect(() => {
    if (finishedRef.current) return;
    const interval = setInterval(() => {
      if (finishedRef.current) return;
      const isTarget = Math.random() < 0.45;
      const letter = isTarget ? target : randomLetter(target);
      setItems((prev) => [
        ...prev,
        {
          id: idRef.current++,
          letter,
          x: 0.05 + Math.random() * 0.85,
          startTs: performance.now(),
          duration: 2400 + Math.random() * 800,
          isTarget,
        },
      ]);
    }, 700);
    return () => clearInterval(interval);
  }, [target]);

  // Cleanup off-screen items, count missed targets
  useEffect(() => {
    const tick = setInterval(() => {
      const now = performance.now();
      setItems((prev) => {
        const remaining: FallingItem[] = [];
        let missedDelta = 0;
        for (const it of prev) {
          if (now - it.startTs > it.duration + 200) {
            if (it.isTarget) missedDelta++;
          } else {
            remaining.push(it);
          }
        }
        if (missedDelta > 0) {
          setMissed((m) => m + missedDelta);
        }
        return remaining;
      });
    }, 250);
    return () => clearInterval(tick);
  }, []);

  function handleTap(item: FallingItem) {
    if (finishedRef.current) return;
    setItems((prev) => prev.filter((p) => p.id !== item.id));
    if (item.isTarget) {
      onCorrect();
      const newCaught = caught + 1;
      setCaught(newCaught);
      const newScore = score + 100;
      setScore(newScore);
      setProgress(newCaught / TOTAL_TARGETS);
      if (newCaught >= TOTAL_TARGETS && !finishedRef.current) {
        finishedRef.current = true;
        const stars = computeStars(missed);
        setTimeout(() => finish({ stars, score: newScore }), 400);
      } else if (newCaught % 3 === 0) {
        setTarget(randomLetter(target));
      }
    } else {
      onWrong();
      setMissed((m) => m + 1);
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-display text-lg text-bark">Tangkap huruf:</span>
        <motion.span
          key={target}
          initial={{ scale: 0.5, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cherry text-white font-display text-4xl shadow-chunky border-2 border-rose-900/30"
        >
          {target}
        </motion.span>
        <div className="text-sm font-bold text-stone-700">
          {caught}/{TOTAL_TARGETS} · ❌ {missed}
        </div>
      </div>

      <div
        className="relative w-full max-w-xl bg-gradient-to-b from-sky-100 to-rose-50 border-4 border-bark/15 rounded-3xl shadow-soft overflow-hidden"
        style={{ height: STAGE_HEIGHT }}
      >
        <AnimatePresence>
          {items.map((it) => (
            <motion.button
              key={it.id}
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: STAGE_HEIGHT + 60, opacity: 1 }}
              exit={{ scale: 1.4, opacity: 0 }}
              transition={{
                duration: it.duration / 1000,
                ease: "linear",
                opacity: { duration: 0.2 },
              }}
              onClick={() => handleTap(it)}
              style={{ left: `calc(${it.x * 100}% - 28px)` }}
              className="absolute kz-no-select w-14 h-14 rounded-2xl bg-white border-2 border-bark/20 shadow-chunky font-display text-3xl text-bark flex items-center justify-center"
            >
              {it.letter}
            </motion.button>
          ))}
        </AnimatePresence>

        <div className="absolute left-0 right-0 bottom-0 h-3 bg-grass/40" />
      </div>

      <p className="mt-3 text-xs sm:text-sm text-stone-600 font-semibold text-center">
        Sentuh huruf yang sama. Jangan sentuh huruf lain ya!
      </p>
    </div>
  );
}

function computeStars(missed: number) {
  if (missed <= 1) return 3;
  if (missed <= 4) return 2;
  return 1;
}
