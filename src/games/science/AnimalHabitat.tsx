import { useState } from "react";
import { motion } from "framer-motion";
import { GameShell } from "@/games/shared/GameShell";
import { DnDWrapper, Draggable, Droppable } from "@/games/shared/DnDWrapper";
import { getGame, getIsland } from "@/data/islands";
import type { DragEndEvent } from "@dnd-kit/core";

type HabitatKey = "laut" | "hutan" | "langit" | "kutub" | "gurun" | "padang";

interface Animal {
  id: string;
  emoji: string;
  habitat: HabitatKey;
  name: string;
}

const HABITATS: {
  key: HabitatKey;
  label: string;
  emoji: string;
  bg: string;
  border: string;
}[] = [
  { key: "laut", label: "Laut", emoji: "🌊", bg: "bg-sky-300", border: "border-sky-700" },
  { key: "hutan", label: "Hutan", emoji: "🌳", bg: "bg-emerald-300", border: "border-emerald-700" },
  { key: "langit", label: "Langit", emoji: "☁️", bg: "bg-blue-200", border: "border-blue-500" },
  { key: "kutub", label: "Kutub", emoji: "❄️", bg: "bg-cyan-100", border: "border-cyan-500" },
  { key: "gurun", label: "Gurun", emoji: "🏜️", bg: "bg-amber-200", border: "border-amber-700" },
  { key: "padang", label: "Padang", emoji: "🌾", bg: "bg-yellow-200", border: "border-yellow-700" },
];

const POOL: Animal[] = [
  { id: "a1", emoji: "🐠", habitat: "laut", name: "Ikan" },
  { id: "a2", emoji: "🐳", habitat: "laut", name: "Paus" },
  { id: "a3", emoji: "🐙", habitat: "laut", name: "Gurita" },
  { id: "a4", emoji: "🦈", habitat: "laut", name: "Hiu" },
  { id: "a5", emoji: "🐬", habitat: "laut", name: "Lumba-lumba" },
  { id: "a6", emoji: "🐅", habitat: "hutan", name: "Harimau" },
  { id: "a7", emoji: "🐒", habitat: "hutan", name: "Monyet" },
  { id: "a8", emoji: "🦌", habitat: "hutan", name: "Rusa" },
  { id: "a9", emoji: "🐍", habitat: "hutan", name: "Ular" },
  { id: "a10", emoji: "🦅", habitat: "langit", name: "Elang" },
  { id: "a11", emoji: "🦉", habitat: "langit", name: "Burung Hantu" },
  { id: "a12", emoji: "🦋", habitat: "langit", name: "Kupu-kupu" },
  { id: "a13", emoji: "🐦", habitat: "langit", name: "Burung" },
  { id: "a14", emoji: "🐧", habitat: "kutub", name: "Penguin" },
  { id: "a15", emoji: "🐻‍❄️", habitat: "kutub", name: "Beruang Kutub" },
  { id: "a16", emoji: "🦭", habitat: "kutub", name: "Anjing Laut" },
  { id: "a17", emoji: "🐫", habitat: "gurun", name: "Unta" },
  { id: "a18", emoji: "🦂", habitat: "gurun", name: "Kalajengking" },
  { id: "a19", emoji: "🦎", habitat: "gurun", name: "Kadal" },
  { id: "a20", emoji: "🐎", habitat: "padang", name: "Kuda" },
  { id: "a21", emoji: "🐄", habitat: "padang", name: "Sapi" },
  { id: "a22", emoji: "🦬", habitat: "padang", name: "Bison" },
];

const ITEMS_PER_ROUND = 10;

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function AnimalHabitat() {
  const game = getGame("animal-habitat")!;
  const island = getIsland(game.islandId)!;
  const [animals] = useState<Animal[]>(() => shuffle(POOL).slice(0, ITEMS_PER_ROUND));
  const [solved, setSolved] = useState<Record<string, HabitatKey>>({});
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState<string | null>(null);

  const remaining = animals.filter((a) => !solved[a.id]);

  return (
    <GameShell
      gameId="animal-habitat"
      island={island}
      title={game.title}
      tutorial={
        <>
          Setiap hewan punya rumahnya sendiri. Tarik hewan ke <b>habitatnya</b> ya!
        </>
      }
    >
      {({ finish, onCorrect, onWrong, setProgress }) => {
        function handleDragEnd(event: DragEndEvent) {
          if (!event.over) return;
          const animal = animals.find((a) => a.id === event.active.id);
          if (!animal) return;
          const target = event.over.id as HabitatKey;
          if (animal.habitat === target) {
            onCorrect();
            const nextSolved = { ...solved, [animal.id]: target };
            setSolved(nextSolved);
            const nextScore = score + 100;
            setScore(nextScore);
            const done = Object.keys(nextSolved).length;
            setProgress(done / ITEMS_PER_ROUND);
            if (done >= ITEMS_PER_ROUND) {
              const stars = computeStars(mistakes);
              setTimeout(() => finish({ stars, score: nextScore }), 500);
            }
          } else {
            onWrong();
            setMistakes((m) => m + 1);
            setShake(animal.id);
            setTimeout(() => setShake(null), 400);
          }
        }

        return (
          <DnDWrapper onDragEnd={handleDragEnd}>
            <div className="text-center mb-2 font-bold text-stone-700">
              Sisa {remaining.length} hewan
            </div>
            <p className="text-center text-xs sm:text-sm text-stone-600 mb-3">
              Tarik hewan ke habitatnya, atau <b>tap hewan</b> lalu <b>tap habitat</b>.
            </p>

            {/* Habitats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {HABITATS.map((h) => {
                const inside = Object.entries(solved)
                  .filter(([, key]) => key === h.key)
                  .map(([id]) => animals.find((a) => a.id === id)!)
                  .filter(Boolean);
                return (
                  <Droppable
                    key={h.key}
                    id={h.key}
                    className={`${h.bg} border-4 ${h.border} rounded-3xl p-3 shadow-chunky min-h-[7.5rem] flex flex-col items-center`}
                    activeClassName="ring-4 ring-white scale-105 transition"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-3xl">{h.emoji}</span>
                      <span className="font-display text-lg text-bark">{h.label}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 justify-center mt-2">
                      {inside.map((a) => (
                        <motion.span
                          key={a.id}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-3xl"
                        >
                          {a.emoji}
                        </motion.span>
                      ))}
                    </div>
                  </Droppable>
                );
              })}
            </div>

            {/* Pool */}
            <div className="bg-white/80 border-4 border-bark/15 rounded-3xl p-4 shadow-soft min-h-[7rem]">
              <div className="text-center text-sm font-bold text-stone-600 mb-2">
                Tarik hewan ke habitatnya
              </div>
              <div className="flex justify-center gap-3 flex-wrap">
                {remaining.map((a) => (
                  <motion.div
                    key={a.id}
                    layout
                    animate={shake === a.id ? { x: [-6, 6, -4, 4, 0] } : { x: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Draggable id={a.id} className="block">
                      <span className="kz-no-select inline-flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white border-2 border-bark/15 shadow-chunky">
                        <span className="text-4xl sm:text-5xl leading-none">{a.emoji}</span>
                        <span className="text-[10px] sm:text-xs font-bold text-stone-600 mt-0.5">
                          {a.name}
                        </span>
                      </span>
                    </Draggable>
                  </motion.div>
                ))}
              </div>
            </div>
          </DnDWrapper>
        );
      }}
    </GameShell>
  );
}

function computeStars(mistakes: number): number {
  if (mistakes === 0) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}
