import { useMemo } from "react";
import { MemoryGame, type MemoryPair } from "@/games/shared/MemoryGame";

const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "R", "S", "T", "U"];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function AlphabetMemory() {
  const pairs = useMemo<MemoryPair[]>(() => {
    return shuffle(LETTERS).slice(0, 6).map((l) => ({
      pairId: l,
      a: { label: l },
      b: { label: l.toLowerCase() },
    }));
  }, []);

  return (
    <MemoryGame
      gameId="alphabet-memory"
      title="Memori Huruf"
      tutorial={
        <>
          Cari pasangan <b>huruf besar</b> dan <b>huruf kecil</b> yang sama. Klik kartu untuk membukanya.
        </>
      }
      pairs={pairs}
      cardColor="bg-cherry/20"
    />
  );
}
