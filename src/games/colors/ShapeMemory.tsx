import { useMemo } from "react";
import { MemoryGame, type MemoryPair } from "@/games/shared/MemoryGame";

const SHAPES: { name: string; emoji: string }[] = [
  { name: "Lingkaran", emoji: "⚪" },
  { name: "Kotak", emoji: "🟦" },
  { name: "Hati", emoji: "❤️" },
  { name: "Bintang", emoji: "⭐" },
  { name: "Berlian", emoji: "🔷" },
  { name: "Bunga", emoji: "🌸" },
  { name: "Pelangi", emoji: "🌈" },
  { name: "Bulan", emoji: "🌙" },
  { name: "Matahari", emoji: "☀️" },
  { name: "Awan", emoji: "☁️" },
  { name: "Salju", emoji: "❄️" },
  { name: "Petir", emoji: "⚡" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function ShapeMemory() {
  const pairs = useMemo<MemoryPair[]>(() => {
    const picks = shuffle(SHAPES).slice(0, 6);
    return picks.map((s) => ({
      pairId: s.name,
      a: { label: "", emoji: s.emoji },
      b: { label: "", emoji: s.emoji, sub: s.name },
    }));
  }, []);

  return (
    <MemoryGame
      gameId="shape-memory"
      title="Memori Bentuk"
      tutorial={
        <>
          Buka dua kartu, cari <b>bentuk yang sama</b>. Coba ingat-ingat ya!
        </>
      }
      pairs={pairs}
      cardColor="bg-lavender/25"
    />
  );
}
