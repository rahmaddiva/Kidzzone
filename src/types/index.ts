export type AgeGroup = "tk" | "sd-awal" | "sd-akhir";

export type IslandId =
  | "huruf"
  | "angka"
  | "warna"
  | "sains"
  | "sd-matematika"
  | "sd-indo"
  | "sd-english"
  | "sd-ipa"
  | "sd-logika"
  | "sd-geografi"
  | "sd-sejarah"
  | "sd-cerita";

export type GameId =
  // TK
  | "letter-match"
  | "count-the-fruit"
  | "color-sort"
  | "animal-habitat"
  | "alphabet-memory"
  | "number-memory"
  | "shape-memory"
  | "nature-memory"
  | "letter-catch"
  | "balloon-pop"
  | "shape-runner"
  | "plant-grow"
  // TK extras (Fase 9C)
  | "syllable-join"
  | "vowel-hunt"
  | "number-order"
  | "add-simple"
  | "color-mix"
  | "bigger-smaller"
  | "animal-sound"
  | "weather-activity"
  // SD core (Fase 9A)
  | "quick-math"
  | "word-problem"
  | "word-builder"
  | "read-and-answer"
  | "word-match"
  | "listen-and-pick"
  | "body-parts"
  | "water-cycle"
  | "block-code"
  | "pattern-next"
  // SD extras (Fase 9B)
  | "province-capital"
  | "traditional-knowledge"
  | "hero-quiz"
  | "timeline-sort"
  | "branching-story"
  | "speed-quiz"
  // SD extras (Fase 9C)
  | "time-read"
  | "shape-math"
  | "synonym-quiz"
  | "sentence-order"
  | "number-in-english"
  | "simple-conversation"
  | "plant-parts"
  | "solar-system"
  | "odd-one-out"
  | "riddle-quiz"
  | "island-spotting"
  | "neighbor-countries"
  | "heritage-match"
  | "national-symbols"
  | "proverb-quiz"
  | "emotion-scene";

export interface KidProfile {
  id: string;
  name: string;
  avatar: string; // emoji or icon key
  ageGroup: AgeGroup;
  createdAt: number;
}

export interface GameProgress {
  stars: number; // 0-3, best
  bestScore: number;
  timesPlayed: number;
  lastPlayedAt: number;
}

export interface Badge {
  code: string;
  earnedAt: number;
}

export interface KidProgressData {
  games: Record<GameId, GameProgress>;
  badges: Badge[];
}

export interface IslandMeta {
  id: IslandId;
  title: string;
  subtitle: string;
  emoji: string;
  color: string; // tailwind class
  bgFrom: string;
  bgTo: string;
  ageGroup: "tk" | "sd"; // sd berarti tampil untuk sd-awal & sd-akhir
  games: GameMeta[];
}

export interface GameMeta {
  id: GameId;
  title: string;
  description: string;
  emoji: string;
  islandId: IslandId;
}

export type FeedbackCategory = "saran" | "bug" | "usul-konten" | "lainnya";

export interface FeedbackContext {
  route: string;
  gameId?: GameId;
  ageGroup?: AgeGroup;
}

export interface FeedbackMetadata {
  userAgent: string;
  viewport: string;
  appVersion: string;
  language: string;
}

export interface FeedbackEntry {
  parentId: string;
  email: string | null;
  displayName: string | null;
  category: FeedbackCategory;
  rating: number; // 1-5
  message: string;
  context: FeedbackContext;
  metadata: FeedbackMetadata;
  kidsCount: number;
  status: "new" | "read" | "in-progress" | "done";
  createdAt: number;
}
