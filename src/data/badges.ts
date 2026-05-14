import type { GameId, KidProgressData } from "@/types";
import { ALL_GAMES } from "@/data/islands";

export interface BadgeDef {
  code: string;
  title: string;
  description: string;
  emoji: string;
  /** Returns true bila syarat sudah terpenuhi berdasarkan progress data */
  isEarned: (p: KidProgressData) => boolean;
}

const totalStars = (p: KidProgressData) =>
  Object.values(p.games).reduce((acc, g) => acc + (g?.stars ?? 0), 0);

const totalPlays = (p: KidProgressData) =>
  Object.values(p.games).reduce((acc, g) => acc + (g?.timesPlayed ?? 0), 0);

const gamesWithThreeStars = (p: KidProgressData) =>
  Object.values(p.games).filter((g) => (g?.stars ?? 0) >= 3).length;

const islandStars = (p: KidProgressData, island: string) => {
  const ids = ALL_GAMES.filter((g) => g.islandId === island).map((g) => g.id);
  return ids.reduce((acc, id) => acc + (p.games[id as GameId]?.stars ?? 0), 0);
};

const islandPerfect = (p: KidProgressData, island: string) => {
  const ids = ALL_GAMES.filter((g) => g.islandId === island).map((g) => g.id);
  return ids.length > 0 && ids.every((id) => (p.games[id as GameId]?.stars ?? 0) >= 3);
};

export const BADGES: BadgeDef[] = [
  // ─── General ───
  {
    code: "first-play",
    title: "Pemain Baru",
    description: "Selesaikan satu permainan pertama",
    emoji: "🎉",
    isEarned: (p) => totalPlays(p) >= 1,
  },
  {
    code: "five-plays",
    title: "Rajin Belajar",
    description: "Mainkan total 5 permainan",
    emoji: "⏰",
    isEarned: (p) => totalPlays(p) >= 5,
  },
  {
    code: "ten-plays",
    title: "Jagoan Main",
    description: "Mainkan total 10 permainan",
    emoji: "💪",
    isEarned: (p) => totalPlays(p) >= 10,
  },
  {
    code: "first-perfect",
    title: "Bintang Pertama",
    description: "Dapat 3 bintang di salah satu game",
    emoji: "🌟",
    isEarned: (p) => gamesWithThreeStars(p) >= 1,
  },
  {
    code: "five-perfect",
    title: "Pemburu Bintang",
    description: "Dapat 3 bintang di 5 game berbeda",
    emoji: "✨",
    isEarned: (p) => gamesWithThreeStars(p) >= 5,
  },
  {
    code: "twenty-stars",
    title: "Kolektor Bintang",
    description: "Kumpulkan 20 bintang total",
    emoji: "⭐",
    isEarned: (p) => totalStars(p) >= 20,
  },
  // ─── TK Islands ───
  {
    code: "letters-master",
    title: "Master Huruf",
    description: "Selesaikan semua game di Pulau Huruf dengan 3 bintang",
    emoji: "🔤",
    isEarned: (p) => islandPerfect(p, "huruf"),
  },
  {
    code: "numbers-master",
    title: "Master Angka",
    description: "Selesaikan semua game di Pulau Angka dengan 3 bintang",
    emoji: "🔢",
    isEarned: (p) => islandPerfect(p, "angka"),
  },
  {
    code: "colors-master",
    title: "Master Warna",
    description: "Selesaikan semua game di Pulau Warna dengan 3 bintang",
    emoji: "🎨",
    isEarned: (p) => islandPerfect(p, "warna"),
  },
  {
    code: "science-master",
    title: "Master Sains",
    description: "Selesaikan semua game di Pulau Sains dengan 3 bintang",
    emoji: "🌿",
    isEarned: (p) => islandPerfect(p, "sains"),
  },
  // ─── SD Zones ───
  {
    code: "mathlete",
    title: "Mathlete",
    description: "Dapat 3 bintang di kedua game Matematika",
    emoji: "🧮",
    isEarned: (p) => islandPerfect(p, "sd-matematika"),
  },
  {
    code: "young-reader",
    title: "Pembaca Cilik",
    description: "Dapat 3 bintang di kedua game Bahasa Indonesia",
    emoji: "📖",
    isEarned: (p) => islandPerfect(p, "sd-indo"),
  },
  {
    code: "polyglot",
    title: "Polyglot",
    description: "Dapat 3 bintang di kedua game Bahasa Inggris",
    emoji: "🌍",
    isEarned: (p) => islandPerfect(p, "sd-english"),
  },
  {
    code: "junior-scientist",
    title: "Saintis Junior",
    description: "Dapat 3 bintang di kedua game IPA",
    emoji: "🔬",
    isEarned: (p) => islandPerfect(p, "sd-ipa"),
  },
  {
    code: "young-coder",
    title: "Coder Cilik",
    description: "Dapat 3 bintang di kedua game Logika",
    emoji: "💻",
    isEarned: (p) => islandPerfect(p, "sd-logika"),
  },
  {
    code: "geographer",
    title: "Penjelajah Nusantara",
    description: "Dapat 3 bintang di kedua game Geografi",
    emoji: "🗺️",
    isEarned: (p) => islandPerfect(p, "sd-geografi"),
  },
  {
    code: "historian",
    title: "Sejarawan Cilik",
    description: "Dapat 3 bintang di kedua game Sejarah",
    emoji: "🏛️",
    isEarned: (p) => islandPerfect(p, "sd-sejarah"),
  },
  {
    code: "storyteller",
    title: "Pendongeng",
    description: "Dapat 3 bintang di kedua game Zona Cerita",
    emoji: "📜",
    isEarned: (p) => islandPerfect(p, "sd-cerita"),
  },
  // ─── Cross-cutting ───
  {
    code: "explorer",
    title: "Penjelajah",
    description: "Mainkan minimal 1 game dari setiap pulau atau zona",
    emoji: "🗺️",
    isEarned: (p) => {
      const islands = ["huruf", "angka", "warna", "sains"];
      const sdZones = ["sd-matematika", "sd-indo", "sd-english", "sd-ipa", "sd-logika", "sd-geografi", "sd-sejarah", "sd-cerita"];
      const tkExplored = islands.every((i) => islandStars(p, i) > 0);
      const sdExplored = sdZones.every((i) => islandStars(p, i) > 0);
      return tkExplored || sdExplored; // explorer di salah satu kelompok cukup
    },
  },
  {
    code: "all-master",
    title: "Juara Sejati",
    description: "Dapat 3 bintang di semua game di kelompok usiamu",
    emoji: "👑",
    isEarned: (p) => {
      // Cek apakah semua game yang pernah dimainkan punya 3⭐ dan minimal cover 1 kelompok
      const tkIds = ALL_GAMES.filter((g) => ["huruf", "angka", "warna", "sains"].includes(g.islandId as string)).map((g) => g.id);
      const sdIds = ALL_GAMES.filter((g) => (g.islandId as string).startsWith("sd-")).map((g) => g.id);
      const tkAll3 = tkIds.every((id) => (p.games[id]?.stars ?? 0) >= 3);
      const sdAll3 = sdIds.every((id) => (p.games[id]?.stars ?? 0) >= 3);
      return tkAll3 || sdAll3;
    },
  },
];

export function findNewBadges(progress: KidProgressData): BadgeDef[] {
  const earnedCodes = new Set(progress.badges.map((b) => b.code));
  return BADGES.filter((b) => b.isEarned(progress) && !earnedCodes.has(b.code));
}

export function getBadge(code: string): BadgeDef | undefined {
  return BADGES.find((b) => b.code === code);
}
