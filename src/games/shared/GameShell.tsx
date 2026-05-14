import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { TopBar } from "@/components/layout/TopBar";
import { Mascot } from "@/components/ui/Mascot";
import { BigButton } from "@/components/ui/BigButton";
import { Modal } from "@/components/ui/Modal";
import { Stars } from "@/components/ui/Stars";
import { ConfettiBurst } from "@/components/ui/ConfettiBurst";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useSound } from "@/hooks/useSound";
import { useKidStore } from "@/store/kidStore";
import type { GameId, IslandMeta } from "@/types";

export interface GameResult {
  stars: number;
  score: number;
}

export interface GameShellChildProps {
  finish: (result: GameResult) => void;
  onCorrect: () => void;
  onWrong: () => void;
  setProgress: (value: number) => void; // 0..1
}

interface GameShellProps {
  gameId: GameId;
  island: IslandMeta;
  title: string;
  tutorial: ReactNode;
  children: (props: GameShellChildProps) => ReactNode;
}

export function GameShell({ gameId, island, title, tutorial, children }: GameShellProps) {
  const nav = useNavigate();
  const { play } = useSound();
  const recordGame = useKidStore((s) => s.recordGame);
  const pendingBadges = useKidStore((s) => s.pendingBadges);
  const clearPendingBadges = useKidStore((s) => s.clearPendingBadges);

  const [phase, setPhase] = useState<"intro" | "play" | "done">("intro");
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<GameResult | null>(null);
  const [feedback, setFeedback] = useState<null | "good" | "bad">(null);
  const [sessionKey, setSessionKey] = useState(0);
  const [showBadge, setShowBadge] = useState(false);

  function handleFinish(r: GameResult) {
    setResult(r);
    setPhase("done");
    play("win");
    void recordGame(gameId, r.stars, r.score);
  }

  function flash(kind: "good" | "bad") {
    setFeedback(kind);
    setTimeout(() => setFeedback((prev) => (prev === kind ? null : prev)), 450);
  }

  function handleCorrect() {
    play("correct");
    flash("good");
  }

  function handleWrong() {
    play("wrong");
    flash("bad");
  }

  function restart() {
    setProgress(0);
    setResult(null);
    setSessionKey((k) => k + 1);
    setPhase("intro");
  }

  // When pending badges arrive after recordGame, show modal after the result modal.
  useEffect(() => {
    if (phase === "done" && pendingBadges.length > 0) {
      const t = setTimeout(() => setShowBadge(true), 900);
      return () => clearTimeout(t);
    }
  }, [phase, pendingBadges]);

  useEffect(() => {
    setProgress(0);
  }, [sessionKey]);

  return (
    <div
      className="min-h-screen relative"
      style={{ background: `linear-gradient(180deg, ${island.bgFrom}, ${island.bgTo})` }}
    >
      <TopBar showBack backTo={`/pulau/${island.id}`} title={title} />

      {/* Top progress bar (only during play) */}
      {phase === "play" && (
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ProgressBar value={progress} color={island.color} />
        </div>
      )}

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-16">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center text-center gap-6 mt-6"
            >
              <Mascot size="lg" pose="happy" message={tutorial} />
              <BigButton size="xl" onClick={() => setPhase("play")}>
                Mulai Main
              </BigButton>
            </motion.div>
          )}

          {phase === "play" && (
            <motion.div
              key={`play-${sessionKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4"
            >
              {children({
                finish: handleFinish,
                onCorrect: handleCorrect,
                onWrong: handleWrong,
                setProgress,
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* feedback overlay */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              key={feedback}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.4, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="pointer-events-none fixed inset-0 flex items-center justify-center z-40"
            >
              <div
                className={`text-[8rem] drop-shadow-[0_4px_0_rgba(0,0,0,0.15)] ${
                  feedback === "good" ? "text-grass" : "text-rose-500"
                }`}
              >
                {feedback === "good" ? "✓" : "✗"}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Done modal */}
      <Modal open={phase === "done" && !!result} closeOnBackdrop={false}>
        {result && (
          <>
            <div className="text-6xl">🎉</div>
            <h2 className="mt-2 font-display text-3xl text-bark">Hebat!</h2>
            <p className="text-stone-600 mt-1">Kamu dapat:</p>
            <div className="mt-3 flex justify-center">
              <Stars value={result.stars} size={48} animate />
            </div>
            <p className="mt-2 font-display text-2xl text-bark">Skor {result.score}</p>
            <div className="mt-6 flex gap-3 justify-center flex-wrap">
              <BigButton variant="ghost" size="md" onClick={() => nav(`/pulau/${island.id}`)}>
                Pulau
              </BigButton>
              <BigButton variant="primary" size="md" onClick={restart}>
                Main Lagi
              </BigButton>
            </div>
          </>
        )}
      </Modal>
      <ConfettiBurst trigger={phase === "done" && (result?.stars ?? 0) >= 2} />

      {/* Newly earned badges modal */}
      <Modal
        open={showBadge && pendingBadges.length > 0}
        closeOnBackdrop={false}
      >
        <div className="text-6xl">{pendingBadges[0]?.emoji ?? "🏆"}</div>
        <h2 className="mt-2 font-display text-2xl text-bark">Lencana Baru!</h2>
        {pendingBadges.length === 1 ? (
          <>
            <p className="mt-2 font-display text-xl text-cherry">
              {pendingBadges[0].title}
            </p>
            <p className="text-stone-600 mt-1">{pendingBadges[0].description}</p>
          </>
        ) : (
          <>
            <p className="mt-2 text-stone-600">Kamu mendapat {pendingBadges.length} lencana sekaligus!</p>
            <ul className="mt-3 space-y-1 text-left mx-auto max-w-xs">
              {pendingBadges.map((b) => (
                <li key={b.code} className="flex items-center gap-2 bg-white/60 rounded-xl px-3 py-1.5 border border-bark/15">
                  <span className="text-2xl">{b.emoji}</span>
                  <span className="font-bold text-bark">{b.title}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="mt-5 flex justify-center">
          <BigButton
            variant="primary"
            size="md"
            onClick={() => {
              setShowBadge(false);
              clearPendingBadges();
            }}
          >
            Keren!
          </BigButton>
        </div>
      </Modal>
    </div>
  );
}
