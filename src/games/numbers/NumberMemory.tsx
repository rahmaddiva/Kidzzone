import { useMemo } from "react";
import { MemoryGame, type MemoryPair } from "@/games/shared/MemoryGame";

const FRUITS = ["🍎", "🍌", "🍓", "🍇", "🍊", "🍉", "🍑", "🥝", "🥭", "🍒"];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function NumberMemory() {
  const pairs = useMemo<MemoryPair[]>(() => {
    const counts = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 6);
    return counts.map((n, i) => {
      const fruit = FRUITS[i % FRUITS.length];
      const visual = Array.from({ length: n }).map(() => fruit).join(" ");
      return {
        pairId: `n-${n}`,
        a: { label: String(n) },
        b: { label: "", emoji: visual },
      };
    });
  }, []);

  return (
    <MemoryGame
      gameId="number-memory"
      title="Memori Angka"
      tutorial={
        <>
          Setiap angka punya pasangan <b>jumlah benda</b> yang sama. Klik dua kartu untuk mencocokkan.
        </>
      }
      pairs={pairs}
      cardColor="bg-sky/20"
    />
  );
}
