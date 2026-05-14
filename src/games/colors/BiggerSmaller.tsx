import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

const ITEMS = [
  { emoji: "🐘", name: "Gajah" },
  { emoji: "🐭", name: "Tikus" },
  { emoji: "🦒", name: "Jerapah" },
  { emoji: "🐜", name: "Semut" },
  { emoji: "🐳", name: "Paus" },
  { emoji: "🐟", name: "Ikan kecil" },
  { emoji: "🌳", name: "Pohon" },
  { emoji: "🌿", name: "Rumput" },
  { emoji: "🏠", name: "Rumah" },
  { emoji: "🏰", name: "Istana" },
  { emoji: "🚗", name: "Mobil" },
  { emoji: "🚲", name: "Sepeda" },
  { emoji: "🏔️", name: "Gunung" },
  { emoji: "⛰️", name: "Bukit" },
  { emoji: "🐝", name: "Lebah" },
  { emoji: "🦅", name: "Elang" },
  { emoji: "🐳", name: "Paus biru" },
  { emoji: "🐬", name: "Lumba-lumba" },
  { emoji: "✈️", name: "Pesawat" },
  { emoji: "🚀", name: "Roket" },
  { emoji: "🌍", name: "Bumi" },
  { emoji: "🌕", name: "Bulan" },
  { emoji: "☀️", name: "Matahari" },
  { emoji: "⭐", name: "Bintang kecil" },
  { emoji: "🍉", name: "Semangka" },
  { emoji: "🍒", name: "Ceri" },
  { emoji: "🐢", name: "Kura-kura" },
  { emoji: "🐌", name: "Siput" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function build(): QuizQuestion[] {
  const list: QuizQuestion[] = [];
  // Pasangan benda: pilih 2 yang punya ukuran berbeda jelas
  const PAIRS: [number, number][] = [
    [0, 1], // gajah vs tikus
    [2, 3], // jerapah vs semut
    [4, 5], // paus vs ikan kecil
    [6, 7], // pohon vs rumput
    [8, 10], // rumah vs mobil
    [9, 8], // istana vs rumah
    [12, 13], // gunung vs bukit
    [11, 10], // sepeda vs mobil
    [14, 15], // lebah vs elang
    [16, 17], // paus biru vs lumba-lumba
    [18, 19], // pesawat vs roket (roket lebih besar)
    [20, 21], // bumi vs bulan
    [22, 23], // matahari vs bintang kecil
    [24, 25], // semangka vs ceri
    [26, 27], // kura-kura vs siput
    [0, 14], // gajah vs lebah
    [4, 1], // paus vs tikus
    [22, 20], // matahari vs bumi
    [9, 11], // istana vs sepeda
    [2, 27], // jerapah vs siput
  ];
  const picks = shuffle(PAIRS).slice(0, 6);
  picks.forEach((pair, i) => {
    const [biggerIdx, smallerIdx] = pair;
    const big = ITEMS[biggerIdx];
    const small = ITEMS[smallerIdx];
    const askBigger = Math.random() < 0.5;
    const target = askBigger ? big : small;
    const opts = shuffle([
      { label: big.name, emoji: big.emoji },
      { label: small.name, emoji: small.emoji },
    ]);
    list.push({
      id: `bs-${i}`,
      prompt: (
        <span>
          Mana yang lebih <b>{askBigger ? "BESAR" : "KECIL"}</b>?
        </span>
      ),
      options: opts,
      correctIndex: opts.findIndex((o) => o.label === target.name),
    });
  });
  return list;
}

export function BiggerSmaller() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="bigger-smaller"
      title="Besar Kecil"
      tutorial={<>Lihat dua benda, pilih yang lebih besar atau lebih kecil sesuai pertanyaan.</>}
      questions={questions}
    />
  );
}
