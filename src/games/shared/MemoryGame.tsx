import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { GameShell } from "@/games/shared/GameShell";
import { getGame, getIsland } from "@/data/islands";
import type { GameId } from "@/types";

export interface MemoryPair {
  /** id pasangan, sama untuk dua kartu yang cocok */
  pairId: string;
  /** isi kartu A & B (bisa beda visual: misal A & a) */
  a: { label: string; sub?: string; emoji?: string };
  b: { label: string; sub?: string; emoji?: string };
}

interface Card {
  id: string;
  pairId: string;
  face: { label: string; sub?: string; emoji?: string };
}

interface MemoryGameProps {
  gameId: GameId;
  title: string;
  tutorial: React.ReactNode;
  pairs: MemoryPair[];
  /** warna kartu (Tailwind bg class) */
  cardColor: string;
  /** warna kartu saat sudah cocok */
  matchedColor?: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck(pairs: MemoryPair[]): Card[] {
  const deck: Card[] = [];
  for (const p of pairs) {
    deck.push({ id: `${p.pairId}-A`, pairId: p.pairId, face: p.a });
    deck.push({ id: `${p.pairId}-B`, pairId: p.pairId, face: p.b });
  }
  return shuffle(deck);
}

export function MemoryGame({
  gameId,
  title,
  tutorial,
  pairs,
  cardColor,
  matchedColor = "bg-grass",
}: MemoryGameProps) {
  const game = getGame(gameId)!;
  const island = getIsland(game.islandId)!;

  const [deck, setDeck] = useState<Card[]>(() => buildDeck(pairs));
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const [busy, setBusy] = useState(false);

  // Reset bila props pairs berubah identitasnya
  useEffect(() => {
    setDeck(buildDeck(pairs));
    setFlipped([]);
    setMatched(new Set());
    setMistakes(0);
    setScore(0);
    setBusy(false);
  }, [pairs]);

  const total = pairs.length;
  const cols = total <= 6 ? 4 : total <= 8 ? 4 : 4;

  return (
    <GameShell gameId={gameId} island={island} title={title} tutorial={tutorial}>
      {({ finish, onCorrect, onWrong, setProgress }) => {
        function handleClick(card: Card) {
          if (busy) return;
          if (flipped.includes(card.id)) return;
          if (matched.has(card.pairId)) return;

          const next = [...flipped, card.id];
          setFlipped(next);

          if (next.length === 2) {
            setBusy(true);
            const [aId, bId] = next;
            const a = deck.find((c) => c.id === aId)!;
            const b = deck.find((c) => c.id === bId)!;
            if (a.pairId === b.pairId) {
              setTimeout(() => {
                onCorrect();
                const newMatched = new Set(matched);
                newMatched.add(a.pairId);
                setMatched(newMatched);
                const nextScore = score + 100;
                setScore(nextScore);
                setProgress(newMatched.size / total);
                setFlipped([]);
                setBusy(false);
                if (newMatched.size >= total) {
                  const stars = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
                  setTimeout(() => finish({ stars, score: nextScore }), 400);
                }
              }, 500);
            } else {
              setTimeout(() => {
                onWrong();
                setMistakes((m) => m + 1);
                setFlipped([]);
                setBusy(false);
              }, 850);
            }
          }
        }

        return (
          <div className="flex flex-col items-center">
            <div className="text-center mb-4 font-bold text-stone-700">
              Pasangan ditemukan: {matched.size} / {total}
            </div>

            <div
              className={clsx(
                "grid gap-2 sm:gap-3 w-full max-w-xl",
                cols === 4 && "grid-cols-4"
              )}
            >
              {deck.map((card) => {
                const isFlipped =
                  flipped.includes(card.id) || matched.has(card.pairId);
                const isMatched = matched.has(card.pairId);
                return (
                  <button
                    key={card.id}
                    onClick={() => handleClick(card)}
                    className={clsx(
                      "kz-no-select aspect-square rounded-2xl border-4 shadow-chunky",
                      "transition-transform active:scale-95",
                      isMatched
                        ? `${matchedColor} border-emerald-800/40`
                        : isFlipped
                          ? `${cardColor} border-bark/30`
                          : "bg-white border-bark/20 hover:bg-cream"
                    )}
                    style={{ perspective: 600 }}
                  >
                    <motion.div
                      animate={{ rotateY: isFlipped ? 0 : 180 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      {isFlipped ? (
                        <div className="flex flex-col items-center justify-center px-1">
                          {card.face.emoji && (
                            <span
                              className="leading-tight text-center break-words"
                              style={{
                                fontSize:
                                  card.face.emoji.length > 6
                                    ? "1.1rem"
                                    : card.face.emoji.length > 3
                                      ? "1.6rem"
                                      : "2.4rem",
                              }}
                            >
                              {card.face.emoji}
                            </span>
                          )}
                          {card.face.label && (
                            <span className="font-display text-2xl sm:text-4xl text-bark">
                              {card.face.label}
                            </span>
                          )}
                          {card.face.sub && (
                            <span className="text-xs sm:text-sm font-semibold text-stone-700">
                              {card.face.sub}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="font-display text-3xl sm:text-5xl text-bark/40">
                          ?
                        </span>
                      )}
                    </motion.div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      }}
    </GameShell>
  );
}
