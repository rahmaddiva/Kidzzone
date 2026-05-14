import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";

const STAGES = ["🌱", "🌿", "🪴", "🌷"]; // tunas → daun → pot → bunga
const STAGE_NAMES = ["Tunas", "Daun", "Tanaman", "Berbunga!"];
const TARGET_DROPS = 6; // jumlah tetes air benar untuk menang
const SLOT_OPEN_MS = 1700; // waktu kelopak terbuka
const SLOT_GAP_MS = 1100; // jeda antar siklus

export function PlantGrow() {
  const game = getGame("plant-grow")!;
  const island = getIsland(game.islandId)!;
  return (
    <GameShell
      gameId="plant-grow"
      island={island}
      title={game.title}
      tutorial={
        <>
          Saat tanahnya <b>haus</b> (muncul 💧), klik untuk menyiramnya. Jangan menyiram saat sudah cukup ya!
        </>
      }
    >
      {(p) => <Stage {...p} />}
    </GameShell>
  );
}

function Stage({ finish, onCorrect, onWrong, setProgress }: GameShellChildProps) {
  const [thirsty, setThirsty] = useState(false);
  const [drops, setDrops] = useState(0);
  const [over, setOver] = useState(0); // siram saat sudah cukup
  const [score, setScore] = useState(0);
  const finishedRef = useRef(false);
  const phaseRef = useRef<"closed" | "open">("closed");

  // Cycle thirsty / not thirsty
  useEffect(() => {
    if (finishedRef.current) return;
    let active = true;
    function loop() {
      if (!active || finishedRef.current) return;
      // become thirsty after gap
      const t1 = setTimeout(() => {
        if (!active || finishedRef.current) return;
        phaseRef.current = "open";
        setThirsty(true);
        // close after window
        const t2 = setTimeout(() => {
          if (!active || finishedRef.current) return;
          phaseRef.current = "closed";
          setThirsty(false);
          loop();
        }, SLOT_OPEN_MS);
        timeouts.push(t2);
      }, SLOT_GAP_MS);
      timeouts.push(t1);
    }
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    loop();
    return () => {
      active = false;
      timeouts.forEach((t) => clearTimeout(t));
    };
  }, []);

  function handleWater() {
    if (finishedRef.current) return;
    if (thirsty) {
      // good drop
      onCorrect();
      phaseRef.current = "closed";
      setThirsty(false);
      const newDrops = drops + 1;
      setDrops(newDrops);
      const newScore = score + 100;
      setScore(newScore);
      setProgress(newDrops / TARGET_DROPS);
      if (newDrops >= TARGET_DROPS) {
        finishedRef.current = true;
        const stars = over === 0 ? 3 : over <= 2 ? 2 : 1;
        setTimeout(() => finish({ stars, score: newScore }), 800);
      }
    } else {
      onWrong();
      setOver((o) => o + 1);
    }
  }

  const stageIdx = Math.min(STAGES.length - 1, Math.floor((drops / TARGET_DROPS) * STAGES.length));

  return (
    <div className="flex flex-col items-center">
      <div className="mb-3 font-bold text-stone-700">
        Tetes air: {drops}/{TARGET_DROPS} · Salah siram: {over}
      </div>

      <div className="relative w-full max-w-md aspect-square bg-gradient-to-b from-sky-100 via-cream to-amber-100 border-4 border-bark/15 rounded-3xl shadow-soft overflow-hidden">
        {/* sun */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-3 right-3 w-14 h-14"
        >
          <div className="w-full h-full bg-sun rounded-full shadow-[0_0_24px_8px_rgba(255,210,63,0.55)]" />
        </motion.div>

        {/* grass strip */}
        <div className="absolute left-0 right-0 bottom-0 h-1/3 bg-emerald-200" />
        <div className="absolute left-0 right-0 bottom-0 h-2 bg-emerald-700/30" />

        {/* plant */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[18%] flex flex-col items-center">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={stageIdx}
              initial={{ scale: 0.5, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220 }}
              className="text-[8rem] sm:text-[10rem] leading-none drop-shadow-[0_4px_0_rgba(0,0,0,0.15)]"
            >
              {STAGES[stageIdx]}
            </motion.div>
          </AnimatePresence>
          <div className="font-display text-sm sm:text-base text-bark">
            {STAGE_NAMES[stageIdx]}
          </div>
        </div>

        {/* thirsty bubble */}
        <AnimatePresence>
          {thirsty && (
            <motion.div
              initial={{ y: 30, opacity: 0, scale: 0.5 }}
              animate={{ y: -10, opacity: 1, scale: 1 }}
              exit={{ y: -40, opacity: 0 }}
              className="absolute left-1/2 -translate-x-1/2 top-[14%] bg-white border-2 border-sky-500 rounded-full px-3 py-1 shadow-chunky font-display text-2xl"
            >
              💧 haus!
            </motion.div>
          )}
        </AnimatePresence>

        {/* tap area button */}
        <button
          onClick={handleWater}
          className="absolute inset-0 kz-no-select"
          aria-label="Siram tanaman"
        />
      </div>

      <p className="mt-3 text-xs sm:text-sm text-stone-600 font-semibold text-center max-w-md">
        Klik area tanaman saat muncul tanda 💧. Tidak perlu klik saat tanaman sudah cukup minum.
      </p>
    </div>
  );
}
