import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface Scene {
  weather: string;
  weatherEmoji: string;
  prompt: string;
  good: { label: string; emoji: string };
  bad: { label: string; emoji: string }[];
}

const SCENES: Scene[] = [
  {
    weather: "Hujan deras",
    weatherEmoji: "🌧️",
    prompt: "Saat hujan deras, sebaiknya kita...",
    good: { label: "Pakai payung & jas hujan", emoji: "☂️" },
    bad: [
      { label: "Berenang di sungai", emoji: "🌊" },
      { label: "Bermain layang-layang", emoji: "🪁" },
      { label: "Tidur di taman", emoji: "🌳" },
    ],
  },
  {
    weather: "Cerah",
    weatherEmoji: "☀️",
    prompt: "Saat cuaca cerah, asyiknya...",
    good: { label: "Bersepeda di taman", emoji: "🚲" },
    bad: [
      { label: "Pakai jas hujan", emoji: "🧥" },
      { label: "Pakai sepatu boot tinggi", emoji: "🥾" },
      { label: "Tidur sepanjang hari", emoji: "💤" },
    ],
  },
  {
    weather: "Berangin kencang",
    weatherEmoji: "🌬️",
    prompt: "Saat berangin kencang, cocoknya...",
    good: { label: "Main layang-layang", emoji: "🪁" },
    bad: [
      { label: "Berenang di laut", emoji: "🏊" },
      { label: "Membakar sampah", emoji: "🔥" },
      { label: "Naik perahu kecil", emoji: "⛵" },
    ],
  },
  {
    weather: "Panas terik",
    weatherEmoji: "🥵",
    prompt: "Saat hari sangat panas, sebaiknya...",
    good: { label: "Minum air putih", emoji: "💧" },
    bad: [
      { label: "Pakai jaket tebal", emoji: "🧥" },
      { label: "Bermain api di luar", emoji: "🔥" },
      { label: "Lari maraton siang bolong", emoji: "🏃" },
    ],
  },
  {
    weather: "Mendung & gelap",
    weatherEmoji: "☁️",
    prompt: "Langit mendung & gelap, sebaiknya...",
    good: { label: "Pulang ke rumah", emoji: "🏠" },
    bad: [
      { label: "Main di puncak gunung", emoji: "⛰️" },
      { label: "Berenang di laut lepas", emoji: "🌊" },
      { label: "Naik pohon tinggi", emoji: "🌳" },
    ],
  },
  {
    weather: "Salju (di luar negeri)",
    weatherEmoji: "❄️",
    prompt: "Saat hujan salju, kita pakai...",
    good: { label: "Jaket tebal & sarung tangan", emoji: "🧤" },
    bad: [
      { label: "Baju renang", emoji: "👙" },
      { label: "Sandal jepit", emoji: "🩴" },
      { label: "Topi pantai", emoji: "👒" },
    ],
  },
  {
    weather: "Badai & petir",
    weatherEmoji: "⛈️",
    prompt: "Saat petir menyambar, kita harus...",
    good: { label: "Berlindung di dalam rumah", emoji: "🏠" },
    bad: [
      { label: "Berdiri di bawah pohon tinggi", emoji: "🌳" },
      { label: "Main di lapangan terbuka", emoji: "🏟️" },
      { label: "Pegang tiang besi", emoji: "🪛" },
    ],
  },
  {
    weather: "Berkabut tebal",
    weatherEmoji: "🌫️",
    prompt: "Saat kabut tebal, sebaiknya...",
    good: { label: "Berhati-hati & pakai lampu", emoji: "🔦" },
    bad: [
      { label: "Naik sepeda kencang", emoji: "🚴" },
      { label: "Bermain di tepi jurang", emoji: "⛰️" },
      { label: "Berenang di danau", emoji: "🏊" },
    ],
  },
  {
    weather: "Gerimis",
    weatherEmoji: "🌦️",
    prompt: "Saat gerimis ringan, kita bisa...",
    good: { label: "Tetap pakai payung saja", emoji: "☂️" },
    bad: [
      { label: "Tidak peduli, basah-basahan", emoji: "💧" },
      { label: "Nyalakan korek api di luar", emoji: "🔥" },
      { label: "Berdiri di tengah jalan", emoji: "🚗" },
    ],
  },
  {
    weather: "Sangat dingin",
    weatherEmoji: "🥶",
    prompt: "Saat udara sangat dingin, asyiknya...",
    good: { label: "Minum coklat panas & pakai selimut", emoji: "☕" },
    bad: [
      { label: "Berenang di kolam", emoji: "🏊" },
      { label: "Pakai baju pantai", emoji: "👙" },
      { label: "Makan es krim banyak", emoji: "🍦" },
    ],
  },
  {
    weather: "Pagi hari cerah",
    weatherEmoji: "🌄",
    prompt: "Pagi hari cerah, sebaiknya...",
    good: { label: "Olahraga ringan di taman", emoji: "🏃" },
    bad: [
      { label: "Tidur sampai sore", emoji: "💤" },
      { label: "Main game seharian", emoji: "🎮" },
      { label: "Makan permen", emoji: "🍬" },
    ],
  },
  {
    weather: "Sore hari hujan ringan",
    weatherEmoji: "🌅",
    prompt: "Sore hari hujan ringan, asyiknya...",
    good: { label: "Baca buku di rumah", emoji: "📚" },
    bad: [
      { label: "Main bola di lapangan", emoji: "⚽" },
      { label: "Naik gunung", emoji: "🏔️" },
      { label: "Berlayar di laut", emoji: "⛵" },
    ],
  },
  {
    weather: "Banjir di sekitar rumah",
    weatherEmoji: "🌊",
    prompt: "Saat banjir, kita harus...",
    good: { label: "Pindah ke tempat yang lebih tinggi", emoji: "⬆️" },
    bad: [
      { label: "Berenang di air banjir", emoji: "🏊" },
      { label: "Pegang kabel listrik basah", emoji: "⚡" },
      { label: "Main perahu kertas di got", emoji: "🛶" },
    ],
  },
  {
    weather: "Cuaca panas tapi mendung",
    weatherEmoji: "🌥️",
    prompt: "Cuaca panas tapi mendung, cocoknya...",
    good: { label: "Bermain bola di taman", emoji: "⚽" },
    bad: [
      { label: "Pakai jaket tebal", emoji: "🧥" },
      { label: "Pakai selimut wol", emoji: "🛌" },
      { label: "Hidupkan kompor di luar", emoji: "🔥" },
    ],
  },
  {
    weather: "Malam berbintang",
    weatherEmoji: "🌌",
    prompt: "Malam berbintang yang indah, asyiknya...",
    good: { label: "Lihat bintang di teras", emoji: "🔭" },
    bad: [
      { label: "Main di sungai gelap", emoji: "🌊" },
      { label: "Naik pohon tinggi", emoji: "🌳" },
      { label: "Bersepeda tanpa lampu", emoji: "🚲" },
    ],
  },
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
  const picks = shuffle(SCENES).slice(0, 5);
  return picks.map((s, i) => {
    const opts = shuffle([s.good, ...s.bad]);
    return {
      id: `wa-${i}`,
      hero: (
        <div className="text-center">
          <div className="text-7xl">{s.weatherEmoji}</div>
          <div className="font-display text-xl text-bark mt-1">{s.weather}</div>
        </div>
      ),
      prompt: <span>{s.prompt}</span>,
      options: opts.map((o) => ({ label: o.label, emoji: o.emoji })),
      correctIndex: opts.findIndex((o) => o.label === s.good.label),
    };
  });
}

export function WeatherActivity() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="weather-activity"
      title="Cuaca & Aktivitas"
      tutorial={<>Lihat cuacanya, lalu pilih kegiatan yang cocok dan aman dilakukan.</>}
      questions={questions}
    />
  );
}
