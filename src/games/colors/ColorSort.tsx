import { useState } from "react";
import { motion } from "framer-motion";
import { GameShell } from "@/games/shared/GameShell";
import { DnDWrapper, Draggable, Droppable } from "@/games/shared/DnDWrapper";
import { getGame, getIsland } from "@/data/islands";
import type { DragEndEvent } from "@dnd-kit/core";

interface Item {
  id: string;
  emoji: string;
  color: ColorKey;
}

type ColorKey = "merah" | "kuning" | "biru" | "hijau" | "ungu" | "oranye" | "pink";

const COLORS: { key: ColorKey; label: string; bg: string; border: string; ring: string }[] = [
  { key: "merah", label: "Merah", bg: "bg-rose-300", border: "border-rose-700", ring: "ring-rose-500" },
  { key: "kuning", label: "Kuning", bg: "bg-yellow-300", border: "border-amber-700", ring: "ring-yellow-500" },
  { key: "biru", label: "Biru", bg: "bg-sky-300", border: "border-sky-700", ring: "ring-sky-500" },
  { key: "hijau", label: "Hijau", bg: "bg-emerald-300", border: "border-emerald-700", ring: "ring-emerald-500" },
  { key: "ungu", label: "Ungu", bg: "bg-purple-300", border: "border-purple-700", ring: "ring-purple-500" },
  { key: "oranye", label: "Oranye", bg: "bg-orange-300", border: "border-orange-700", ring: "ring-orange-500" },
  { key: "pink", label: "Pink", bg: "bg-pink-300", border: "border-pink-700", ring: "ring-pink-500" },
];

const POOL: Item[] = [
  { id: "i1", emoji: "🍓", color: "merah" },
  { id: "i2", emoji: "🍎", color: "merah" },
  { id: "i3", emoji: "🌶️", color: "merah" },
  { id: "i4", emoji: "🚒", color: "merah" },
  { id: "i5", emoji: "🍌", color: "kuning" },
  { id: "i6", emoji: "🌽", color: "kuning" },
  { id: "i7", emoji: "🌼", color: "kuning" },
  { id: "i8", emoji: "🌻", color: "kuning" },
  { id: "i9", emoji: "🫐", color: "biru" },
  { id: "i10", emoji: "🐳", color: "biru" },
  { id: "i11", emoji: "💧", color: "biru" },
  { id: "i12", emoji: "🐟", color: "biru" },
  { id: "i13", emoji: "🥒", color: "hijau" },
  { id: "i14", emoji: "🐢", color: "hijau" },
  { id: "i15", emoji: "🌳", color: "hijau" },
  { id: "i16", emoji: "🥦", color: "hijau" },
  { id: "i17", emoji: "🍇", color: "ungu" },
  { id: "i18", emoji: "🍆", color: "ungu" },
  { id: "i19", emoji: "🦄", color: "ungu" },
  { id: "i20", emoji: "👾", color: "ungu" },
  { id: "i21", emoji: "🎃", color: "oranye" },
  { id: "i22", emoji: "🥕", color: "oranye" },
  { id: "i23", emoji: "🦊", color: "oranye" },
  { id: "i24", emoji: "🍑", color: "oranye" },
  { id: "i25", emoji: "🌸", color: "pink" },
  { id: "i26", emoji: "🐷", color: "pink" },
  { id: "i27", emoji: "🍡", color: "pink" },
  { id: "i28", emoji: "🦩", color: "pink" },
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

export function ColorSort() {
  const game = getGame("color-sort")!;
  const island = getIsland(game.islandId)!;
  const [items] = useState<Item[]>(() => shuffle(POOL).slice(0, ITEMS_PER_ROUND));
  const [solved, setSolved] = useState<Record<string, ColorKey>>({});
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState<string | null>(null);

  const remaining = items.filter((i) => !solved[i.id]);

  return (
    <GameShell
      gameId="color-sort"
      island={island}
      title={game.title}
      tutorial={
        <>
          Tarik setiap benda ke <b>keranjang warna</b> yang sesuai. Misalnya 🍓 ke keranjang <b>merah</b>.
        </>
      }
    >
      {({ finish, onCorrect, onWrong, setProgress }) => {
        function handleDragEnd(event: DragEndEvent) {
          if (!event.over) return;
          const item = items.find((i) => i.id === event.active.id);
          if (!item) return;
          const target = event.over.id as ColorKey;
          if (item.color === target) {
            onCorrect();
            const nextSolved = { ...solved, [item.id]: target };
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
            setShake(item.id);
            setTimeout(() => setShake(null), 400);
          }
        }

        return (
          <DnDWrapper onDragEnd={handleDragEnd}>
            <div className="text-center mb-2 font-bold text-stone-700">
              Sisa {remaining.length} benda
            </div>
            <p className="text-center text-xs sm:text-sm text-stone-600 mb-3">
              Tarik benda ke keranjang, atau <b>tap benda</b> lalu <b>tap keranjang</b>.
            </p>

            {/* Baskets */}
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 sm:gap-3 mb-6">
              {COLORS.map((c) => {
                const inside = Object.entries(solved)
                  .filter(([, color]) => color === c.key)
                  .map(([id]) => items.find((i) => i.id === id)!)
                  .filter(Boolean);
                return (
                  <Droppable
                    key={c.key}
                    id={c.key}
                    className={`relative ${c.bg} border-4 ${c.border} rounded-3xl p-2 sm:p-3 shadow-chunky min-h-[7rem] flex flex-col items-center`}
                    activeClassName="ring-4 ring-white scale-105 transition"
                  >
                    <div className="text-3xl">🪣</div>
                    <div className="font-display text-xs sm:text-sm text-bark mt-1">
                      {c.label}
                    </div>
                    <div className="flex flex-wrap gap-0.5 justify-center mt-1">
                      {inside.map((it) => (
                        <motion.span
                          key={it.id}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-xl sm:text-2xl"
                        >
                          {it.emoji}
                        </motion.span>
                      ))}
                    </div>
                  </Droppable>
                );
              })}
            </div>

            {/* Pool */}
            <div className="bg-white/70 border-4 border-bark/15 rounded-3xl p-4 shadow-soft min-h-[7rem]">
              <div className="text-center text-sm font-bold text-stone-600 mb-2">
                Tarik benda ke keranjang yang sesuai
              </div>
              <div className="flex justify-center gap-3 flex-wrap">
                {remaining.map((it) => (
                  <motion.div
                    key={it.id}
                    layout
                    animate={shake === it.id ? { x: [-6, 6, -4, 4, 0] } : { x: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Draggable id={it.id} className="block">
                      <span className="kz-no-select inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-white border-2 border-bark/15 shadow-chunky text-4xl sm:text-5xl">
                        {it.emoji}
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
