import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { SpeechHelper } from "@/games/shared/SpeechHelper";
import { getGame, getIsland } from "@/data/islands";
import { useKidStore } from "@/store/kidStore";
import { buildListenWords, type ListenWord } from "@/data/sdContent/english";

export function ListenAndPick() {
  const game = getGame("listen-and-pick")!;
  const island = getIsland(game.islandId)!;
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const words = useMemo(() => buildListenWords(ageGroup), [ageGroup]);

  return (
    <GameShell
      gameId="listen-and-pick"
      island={island}
      title={game.title}
      tutorial={
        <>
          Klik tombol 🔊 untuk mendengar kata Bahasa Inggris, lalu pilih ejaan yang benar. Tidak terdengar? Bisa lihat ejaan saat dilepas.
        </>
      }
    >
      {(p) => <Stage {...p} words={words} />}
    </GameShell>
  );
}

function Stage({
  finish,
  onCorrect,
  onWrong,
  setProgress,
  words,
}: GameShellChildProps & { words: ListenWord[] }) {
  const ttsSupported = SpeechHelper.isSupported();
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const [played, setPlayed] = useState(false);

  const w = words[idx];

  useEffect(() => {
    setProgress(0);
    return () => SpeechHelper.cancel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-play kata setiap soal baru, tapi hanya setelah user pertama kali tekan tombol play
  useEffect(() => {
    if (!ttsSupported) return;
    if (idx > 0) {
      setTimeout(() => SpeechHelper.speak(w.en, { lang: "en-US" }), 200);
      setPlayed(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  if (!w) return null;

  function play() {
    SpeechHelper.speak(w.en, { lang: "en-US" });
    setPlayed(true);
  }

  function handlePick(i: number) {
    if (picked !== null) return;
    setPicked(i);
    setReveal(true);
    if (i === w.correctIndex) {
      onCorrect();
      setScore((s) => s + 100);
    } else {
      onWrong();
      setMistakes((m) => m + 1);
    }
    setTimeout(() => {
      const next = idx + 1;
      if (next >= words.length) {
        const finalScore = score + (i === w.correctIndex ? 100 : 0);
        const stars = mistakes + (i === w.correctIndex ? 0 : 1) <= 0 ? 3 : mistakes <= 2 ? 2 : 1;
        finish({ stars, score: finalScore });
      } else {
        setProgress(next / words.length);
        setIdx(next);
        setPicked(null);
        setReveal(false);
        setPlayed(false);
      }
    }, 1100);
  }

  return (
    <div className="flex flex-col items-center max-w-xl mx-auto">
      <div className="text-center mb-2 font-bold text-stone-700">
        Soal {idx + 1} / {words.length}
      </div>

      <motion.div
        key={w.en}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full bg-white border-4 border-bark/15 rounded-3xl shadow-soft p-5 sm:p-6 text-center"
      >
        <div className="text-7xl">{w.emoji}</div>
        {!ttsSupported && (
          <p className="mt-2 text-sm font-semibold text-stone-600">
            ⚠ Browser tidak mendukung audio. Pilih ejaan yang benar berdasarkan emoji di atas.
          </p>
        )}
        <button
          onClick={play}
          disabled={!ttsSupported}
          className="kz-no-select mt-4 inline-flex items-center justify-center gap-2 rounded-3xl bg-sky text-white border-4 border-sky-900/30 shadow-chunky px-6 py-3 font-display text-2xl active:translate-y-1 active:shadow-none disabled:opacity-40"
        >
          🔊 Putar Kata
        </button>
        {ttsSupported && !played && (
          <p className="mt-2 text-xs text-stone-500">Klik tombol di atas untuk mendengar kata</p>
        )}
      </motion.div>

      <div className="mt-5 grid grid-cols-2 gap-3 w-full">
        <AnimatePresence>
          {w.spellings.map((s, i) => {
            const isCorrect = i === w.correctIndex;
            const isPicked = picked === i;
            const showState = reveal && (isPicked || isCorrect);
            return (
              <motion.button
                key={`${w.en}-${s}-${i}`}
                whileTap={{ scale: 0.97 }}
                onClick={() => handlePick(i)}
                disabled={picked !== null}
                className={clsx(
                  "kz-no-select rounded-2xl border-4 px-4 py-4 font-display text-2xl shadow-chunky transition",
                  showState && isCorrect && "bg-grass/40 border-emerald-700 text-bark",
                  showState && !isCorrect && isPicked && "bg-rose-300 border-rose-700 text-bark",
                  !showState && "bg-white border-bark/20 text-bark hover:bg-cream",
                  picked !== null && !isPicked && !isCorrect && "opacity-60"
                )}
              >
                {s}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {reveal && (
        <p className="mt-4 text-sm font-semibold text-stone-600">
          Jawaban: <b className="text-cherry">{w.en}</b>
        </p>
      )}
    </div>
  );
}
