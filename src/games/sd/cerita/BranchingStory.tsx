import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";
import { STORIES, type Story, type StoryNode } from "@/data/sdContent/stories";

export function BranchingStory() {
  const game = getGame("branching-story")!;
  const island = getIsland(game.islandId)!;
  // Pick a story per session
  const story = useMemo<Story>(() => STORIES[Math.floor(Math.random() * STORIES.length)], []);

  return (
    <GameShell
      gameId="branching-story"
      island={island}
      title={game.title}
      tutorial={
        <>
          Setiap pilihan akan mengubah jalan ceritamu. Pilih dengan bijak, lalu lihat akhir cerita yang kamu buat!
        </>
      }
    >
      {(p) => <Stage {...p} story={story} />}
    </GameShell>
  );
}

function Stage({ finish, onCorrect, onWrong, setProgress, story }: GameShellChildProps & { story: Story }) {
  const [path, setPath] = useState<string[]>([story.start]);
  const currentId = path[path.length - 1];
  const node: StoryNode = story.nodes[currentId];

  function pick(nextId: string) {
    const next = story.nodes[nextId];
    if (!next) return;
    const newPath = [...path, nextId];
    setPath(newPath);
    setProgress(Math.min(1, newPath.length / 5));
    if (next.ending) {
      if (next.ending.isGood) onCorrect();
      else onWrong();
    }
  }

  function done() {
    if (!node.ending) return;
    const stars = node.ending.score >= 250 ? 3 : node.ending.score >= 150 ? 2 : 1;
    finish({ stars, score: node.ending.score });
  }

  if (!node) return null;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-2">
        <div className="text-4xl">{story.emoji}</div>
        <div className="font-display text-2xl text-bark">{story.title}</div>
        <div className="text-sm text-stone-600">{story.intro}</div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentId}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          className="bg-white border-4 border-bark/15 rounded-3xl shadow-soft p-5 sm:p-6 text-center mt-3"
        >
          {node.emoji && <div className="text-6xl mb-2">{node.emoji}</div>}
          <p className="text-lg sm:text-xl text-stone-800 font-semibold leading-relaxed">{node.text}</p>
        </motion.div>
      </AnimatePresence>

      {/* Choices */}
      {node.choices && (
        <div className="mt-4 grid grid-cols-1 gap-3">
          {node.choices.map((c, i) => (
            <motion.button
              key={c.next}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => pick(c.next)}
              className="kz-no-select bg-cream border-4 border-bark/20 rounded-3xl p-4 text-left shadow-chunky font-display text-lg text-bark active:translate-y-1 active:shadow-none"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-sun text-bark font-bold mr-2">
                {String.fromCharCode(65 + i)}
              </span>
              {c.emoji && <span className="text-2xl mr-2">{c.emoji}</span>}
              {c.label}
            </motion.button>
          ))}
        </div>
      )}

      {/* Ending */}
      {node.ending && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={clsx(
            "mt-5 rounded-3xl border-4 p-5 text-center shadow-chunky",
            node.ending.isGood
              ? "bg-grass/30 border-emerald-700"
              : "bg-rose-100 border-rose-700"
          )}
        >
          <div className="text-5xl">{node.ending.isGood ? "🌟" : "💭"}</div>
          <div className="font-display text-2xl text-bark mt-2">{node.ending.title}</div>
          <p className="text-stone-700 mt-2">{node.ending.summary}</p>
          <button
            onClick={done}
            className="kz-no-select mt-4 inline-flex items-center justify-center rounded-3xl bg-sun border-4 border-amber-700 text-bark px-6 py-3 font-display text-xl shadow-chunky active:translate-y-1 active:shadow-none"
          >
            Selesai
          </button>
        </motion.div>
      )}
    </div>
  );
}
