import { useMemo } from "react";
import { MemoryGame, type MemoryPair } from "@/games/shared/MemoryGame";

interface NaturePair {
  animalEmoji: string;
  animalName: string;
  foodEmoji: string;
  foodName: string;
}

const PAIRS: NaturePair[] = [
  { animalEmoji: "🐰", animalName: "Kelinci", foodEmoji: "🥕", foodName: "Wortel" },
  { animalEmoji: "🐵", animalName: "Monyet", foodEmoji: "🍌", foodName: "Pisang" },
  { animalEmoji: "🐭", animalName: "Tikus", foodEmoji: "🧀", foodName: "Keju" },
  { animalEmoji: "🐝", animalName: "Lebah", foodEmoji: "🌼", foodName: "Bunga" },
  { animalEmoji: "🐼", animalName: "Panda", foodEmoji: "🎋", foodName: "Bambu" },
  { animalEmoji: "🐨", animalName: "Koala", foodEmoji: "🌿", foodName: "Daun" },
  { animalEmoji: "🐱", animalName: "Kucing", foodEmoji: "🐟", foodName: "Ikan" },
  { animalEmoji: "🐶", animalName: "Anjing", foodEmoji: "🦴", foodName: "Tulang" },
  { animalEmoji: "🐦", animalName: "Burung", foodEmoji: "🪱", foodName: "Cacing" },
  { animalEmoji: "🦒", animalName: "Jerapah", foodEmoji: "🌳", foodName: "Daun Pohon" },
  { animalEmoji: "🐔", animalName: "Ayam", foodEmoji: "🌽", foodName: "Jagung" },
  { animalEmoji: "🐑", animalName: "Domba", foodEmoji: "🌾", foodName: "Rumput" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function NatureMemory() {
  const pairs = useMemo<MemoryPair[]>(() => {
    const picks = shuffle(PAIRS).slice(0, 6);
    return picks.map((p) => ({
      pairId: p.animalName,
      a: { label: "", emoji: p.animalEmoji, sub: p.animalName },
      b: { label: "", emoji: p.foodEmoji, sub: p.foodName },
    }));
  }, []);

  return (
    <MemoryGame
      gameId="nature-memory"
      title="Memori Alam"
      tutorial={
        <>
          Setiap hewan punya makanan kesukaan. Pasangkan <b>hewan</b> dengan <b>makanannya</b>.
        </>
      }
      pairs={pairs}
      cardColor="bg-grass/25"
    />
  );
}
