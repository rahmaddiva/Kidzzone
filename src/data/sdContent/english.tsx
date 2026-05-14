import type { AgeGroup } from "@/types";
import type { QuizQuestion } from "@/games/shared/QuizGame";

interface EnWord {
  en: string;
  id: string;
  emoji: string;
  category: "animal" | "food" | "thing" | "color" | "number";
}

const POOL: EnWord[] = [
  // Animals
  { en: "cat", id: "kucing", emoji: "🐱", category: "animal" },
  { en: "dog", id: "anjing", emoji: "🐶", category: "animal" },
  { en: "fish", id: "ikan", emoji: "🐟", category: "animal" },
  { en: "bird", id: "burung", emoji: "🐦", category: "animal" },
  { en: "horse", id: "kuda", emoji: "🐴", category: "animal" },
  { en: "lion", id: "singa", emoji: "🦁", category: "animal" },
  { en: "elephant", id: "gajah", emoji: "🐘", category: "animal" },
  { en: "rabbit", id: "kelinci", emoji: "🐰", category: "animal" },
  { en: "monkey", id: "monyet", emoji: "🐵", category: "animal" },
  { en: "tiger", id: "harimau", emoji: "🐅", category: "animal" },
  { en: "bear", id: "beruang", emoji: "🐻", category: "animal" },
  { en: "duck", id: "bebek", emoji: "🦆", category: "animal" },
  { en: "frog", id: "katak", emoji: "🐸", category: "animal" },
  { en: "owl", id: "burung hantu", emoji: "🦉", category: "animal" },
  { en: "snake", id: "ular", emoji: "🐍", category: "animal" },
  { en: "butterfly", id: "kupu-kupu", emoji: "🦋", category: "animal" },
  { en: "cow", id: "sapi", emoji: "🐄", category: "animal" },
  { en: "pig", id: "babi", emoji: "🐷", category: "animal" },

  // Food
  { en: "apple", id: "apel", emoji: "🍎", category: "food" },
  { en: "banana", id: "pisang", emoji: "🍌", category: "food" },
  { en: "orange", id: "jeruk", emoji: "🍊", category: "food" },
  { en: "bread", id: "roti", emoji: "🍞", category: "food" },
  { en: "rice", id: "nasi", emoji: "🍚", category: "food" },
  { en: "milk", id: "susu", emoji: "🥛", category: "food" },
  { en: "egg", id: "telur", emoji: "🥚", category: "food" },
  { en: "cheese", id: "keju", emoji: "🧀", category: "food" },
  { en: "carrot", id: "wortel", emoji: "🥕", category: "food" },
  { en: "watermelon", id: "semangka", emoji: "🍉", category: "food" },
  { en: "grape", id: "anggur", emoji: "🍇", category: "food" },
  { en: "strawberry", id: "stroberi", emoji: "🍓", category: "food" },
  { en: "pizza", id: "pizza", emoji: "🍕", category: "food" },
  { en: "ice cream", id: "es krim", emoji: "🍦", category: "food" },

  // Things
  { en: "car", id: "mobil", emoji: "🚗", category: "thing" },
  { en: "book", id: "buku", emoji: "📚", category: "thing" },
  { en: "pencil", id: "pensil", emoji: "✏️", category: "thing" },
  { en: "house", id: "rumah", emoji: "🏠", category: "thing" },
  { en: "tree", id: "pohon", emoji: "🌳", category: "thing" },
  { en: "sun", id: "matahari", emoji: "☀️", category: "thing" },
  { en: "moon", id: "bulan", emoji: "🌙", category: "thing" },
  { en: "star", id: "bintang", emoji: "⭐", category: "thing" },
  { en: "flower", id: "bunga", emoji: "🌼", category: "thing" },
  { en: "ball", id: "bola", emoji: "⚽", category: "thing" },
  { en: "clock", id: "jam", emoji: "🕐", category: "thing" },
  { en: "umbrella", id: "payung", emoji: "☂️", category: "thing" },
  { en: "key", id: "kunci", emoji: "🔑", category: "thing" },
  { en: "bag", id: "tas", emoji: "🎒", category: "thing" },
  { en: "phone", id: "telepon", emoji: "📱", category: "thing" },
  { en: "guitar", id: "gitar", emoji: "🎸", category: "thing" },
  { en: "boat", id: "perahu", emoji: "🚤", category: "thing" },
  { en: "rainbow", id: "pelangi", emoji: "🌈", category: "thing" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─────── Word Match — kata Inggris → emoji ───────

export function buildWordMatchQuestions(age: AgeGroup): QuizQuestion[] {
  const count = age === "sd-akhir" ? 8 : 6;
  const picks = shuffle(POOL).slice(0, count);
  return picks.map((target, i) => {
    const distractors = shuffle(POOL.filter((p) => p.en !== target.en)).slice(0, 3);
    const options = shuffle([target, ...distractors]);
    return {
      id: `wm-${i}`,
      prompt: (
        <span>
          Mana gambar dari kata <b className="text-cherry">{target.en}</b>?
        </span>
      ),
      options: options.map((o) => ({ label: o.id, emoji: o.emoji })),
      correctIndex: options.indexOf(target),
      explanation: `${target.en} = ${target.id}`,
    };
  });
}

// ─────── Listen & Pick — TTS baca kata, anak pilih ejaan benar ───────

export interface ListenWord {
  en: string;
  emoji: string;
  spellings: string[]; // pilihan, satu di antaranya benar
  correctIndex: number;
}

export function buildListenWords(age: AgeGroup): ListenWord[] {
  const count = age === "sd-akhir" ? 8 : 6;
  const picks = shuffle(POOL).slice(0, count);
  return picks.map((p) => {
    const wrong = generateMisspell(p.en, 3);
    const all = shuffle([p.en, ...wrong]);
    return {
      en: p.en,
      emoji: p.emoji,
      spellings: all,
      correctIndex: all.indexOf(p.en),
    };
  });
}

function generateMisspell(word: string, count: number): string[] {
  const variants = new Set<string>();
  while (variants.size < count) {
    variants.add(misspellOnce(word));
  }
  return Array.from(variants);
}

function misspellOnce(word: string): string {
  if (word.length < 3) return word + "x";
  const chars = word.split("");
  const op = Math.floor(Math.random() * 3);
  const i = Math.floor(Math.random() * chars.length);

  if (op === 0) {
    // swap with neighbor
    const j = Math.min(chars.length - 1, i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  } else if (op === 1) {
    // duplicate a letter
    chars.splice(i, 0, chars[i]);
  } else {
    // replace with similar
    const SIMILAR: Record<string, string> = {
      a: "e", e: "a", i: "y", o: "u", u: "o", c: "k", k: "c", s: "z", z: "s",
    };
    chars[i] = SIMILAR[chars[i]] ?? "x";
  }
  const candidate = chars.join("");
  if (candidate === word) return misspellOnce(word);
  return candidate;
}
