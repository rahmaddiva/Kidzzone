import type { GameId, GameMeta, IslandId, IslandMeta } from "@/types";

export const ISLANDS: IslandMeta[] = [
  // ───────────────── TK ─────────────────
  {
    id: "huruf",
    title: "Pulau Huruf",
    subtitle: "Kenalan dengan A sampai Z",
    emoji: "🔤",
    color: "bg-cherry",
    bgFrom: "#FFE0E0",
    bgTo: "#FFB3B3",
    ageGroup: "tk",
    games: [
      { id: "letter-match", title: "Tebak Awalan", description: "Tarik huruf ke gambar yang awalannya sama", emoji: "🍎", islandId: "huruf" },
      { id: "alphabet-memory", title: "Memori Huruf", description: "Cari pasangan huruf besar dan kecil", emoji: "🧠", islandId: "huruf" },
      { id: "letter-catch", title: "Tangkap Huruf", description: "Tangkap huruf yang benar saat jatuh", emoji: "🎯", islandId: "huruf" },
      { id: "syllable-join", title: "Sambung Suku Kata", description: "Gabungkan dua suku kata jadi satu kata", emoji: "🧩", islandId: "huruf" },
      { id: "vowel-hunt", title: "Buru Vokal", description: "Pilih huruf vokal yang hilang dari kata", emoji: "🔍", islandId: "huruf" },
    ],
  },
  {
    id: "angka",
    title: "Pulau Angka",
    subtitle: "Berhitung itu seru!",
    emoji: "🔢",
    color: "bg-sky",
    bgFrom: "#D6F0FF",
    bgTo: "#9BD9FF",
    ageGroup: "tk",
    games: [
      { id: "count-the-fruit", title: "Hitung Buah", description: "Hitung buahnya, lalu pilih angkanya", emoji: "🍓", islandId: "angka" },
      { id: "number-memory", title: "Memori Angka", description: "Cocokkan angka dengan jumlah benda", emoji: "🧠", islandId: "angka" },
      { id: "balloon-pop", title: "Pop Balon", description: "Pop balon dari angka kecil ke besar", emoji: "🎈", islandId: "angka" },
      { id: "number-order", title: "Urutkan Angka", description: "Susun angka dari kecil ke besar", emoji: "📊", islandId: "angka" },
      { id: "add-simple", title: "Tambah Sederhana", description: "Hitung penjumlahan dengan gambar", emoji: "➕", islandId: "angka" },
    ],
  },
  {
    id: "warna",
    title: "Pulau Warna",
    subtitle: "Pelangi penuh kejutan",
    emoji: "🎨",
    color: "bg-lavender",
    bgFrom: "#EFE0FF",
    bgTo: "#C9A8FF",
    ageGroup: "tk",
    games: [
      { id: "color-sort", title: "Sortir Warna", description: "Letakkan benda di keranjang warna yang tepat", emoji: "🪣", islandId: "warna" },
      { id: "shape-memory", title: "Memori Bentuk", description: "Cocokkan kartu bentuk yang sama", emoji: "🔷", islandId: "warna" },
      { id: "shape-runner", title: "Pelari Bentuk", description: "Kumpulkan bentuk yang diminta saja", emoji: "🏃", islandId: "warna" },
      { id: "color-mix", title: "Campur Warna", description: "Tebak warna hasil campuran dua warna", emoji: "🌈", islandId: "warna" },
      { id: "bigger-smaller", title: "Besar Kecil", description: "Pilih bentuk yang lebih besar atau kecil", emoji: "📏", islandId: "warna" },
    ],
  },
  {
    id: "sains",
    title: "Pulau Sains",
    subtitle: "Jelajah alam dan hewan",
    emoji: "🌿",
    color: "bg-grass",
    bgFrom: "#DDF7E0",
    bgTo: "#A6E5B5",
    ageGroup: "tk",
    games: [
      { id: "animal-habitat", title: "Rumah Hewan", description: "Antar hewan ke habitatnya", emoji: "🦁", islandId: "sains" },
      { id: "nature-memory", title: "Memori Alam", description: "Pasangkan hewan dengan makanannya", emoji: "🥕", islandId: "sains" },
      { id: "plant-grow", title: "Tumbuhkan Tanaman", description: "Siram tanaman tepat waktu sampai berbuah", emoji: "🌱", islandId: "sains" },
      { id: "animal-sound", title: "Suara Hewan", description: "Tebak hewan dari suara yang ditiru", emoji: "🔊", islandId: "sains" },
      { id: "weather-activity", title: "Cuaca & Aktivitas", description: "Pilih kegiatan yang cocok dengan cuaca", emoji: "⛅", islandId: "sains" },
    ],
  },

  // ───────────────── SD ─────────────────
  {
    id: "sd-matematika",
    title: "Zona Matematika",
    subtitle: "Hitung-hitungan untuk jagoan angka",
    emoji: "🧮",
    color: "bg-sky",
    bgFrom: "#D6F0FF",
    bgTo: "#9BD9FF",
    ageGroup: "sd",
    games: [
      { id: "quick-math", title: "Hitung Cepat", description: "Selesaikan soal aritmatika dengan numpad", emoji: "➕", islandId: "sd-matematika" },
      { id: "word-problem", title: "Soal Cerita", description: "Baca cerita pendek, jawab soalnya", emoji: "📝", islandId: "sd-matematika" },
      { id: "time-read", title: "Baca Jam", description: "Baca jam analog dan pilih waktu yang benar", emoji: "🕒", islandId: "sd-matematika" },
      { id: "shape-math", title: "Geometri", description: "Kenali bentuk geometri & hitung sisinya", emoji: "📐", islandId: "sd-matematika" },
    ],
  },
  {
    id: "sd-indo",
    title: "Zona Bahasa Indonesia",
    subtitle: "Membaca dan kata-kata seru",
    emoji: "📖",
    color: "bg-cherry",
    bgFrom: "#FFE0E0",
    bgTo: "#FFB3B3",
    ageGroup: "sd",
    games: [
      { id: "word-builder", title: "Susun Kata", description: "Susun huruf jadi kata sesuai gambar", emoji: "🔤", islandId: "sd-indo" },
      { id: "read-and-answer", title: "Baca & Jawab", description: "Baca paragraf, jawab pertanyaannya", emoji: "📚", islandId: "sd-indo" },
      { id: "synonym-quiz", title: "Sinonim Antonim", description: "Cari kata sama makna atau lawan kata", emoji: "🔀", islandId: "sd-indo" },
      { id: "sentence-order", title: "Susun Kalimat", description: "Urutkan kata jadi kalimat yang benar", emoji: "📜", islandId: "sd-indo" },
    ],
  },
  {
    id: "sd-english",
    title: "Zona Bahasa Inggris",
    subtitle: "Belajar kata Inggris yuk!",
    emoji: "🌍",
    color: "bg-lavender",
    bgFrom: "#EFE0FF",
    bgTo: "#C9A8FF",
    ageGroup: "sd",
    games: [
      { id: "word-match", title: "Word Match", description: "Cocokkan kata Inggris dengan gambar", emoji: "🔠", islandId: "sd-english" },
      { id: "listen-and-pick", title: "Dengar & Pilih", description: "Dengarkan kata, pilih ejaan yang benar", emoji: "🔊", islandId: "sd-english" },
      { id: "number-in-english", title: "Angka Inggris", description: "Cocokkan angka dengan kata Inggrisnya", emoji: "🔢", islandId: "sd-english" },
      { id: "simple-conversation", title: "Sapa & Jawab", description: "Pilih jawaban tepat dalam percakapan", emoji: "💬", islandId: "sd-english" },
    ],
  },
  {
    id: "sd-ipa",
    title: "Zona IPA",
    subtitle: "Tubuh, alam, dan keajaibannya",
    emoji: "🔬",
    color: "bg-grass",
    bgFrom: "#DDF7E0",
    bgTo: "#A6E5B5",
    ageGroup: "sd",
    games: [
      { id: "body-parts", title: "Tubuh & Fungsi", description: "Cocokkan organ tubuh dengan fungsinya", emoji: "🫀", islandId: "sd-ipa" },
      { id: "water-cycle", title: "Siklus Air", description: "Susun urutan siklus air di alam", emoji: "💧", islandId: "sd-ipa" },
      { id: "plant-parts", title: "Bagian Tumbuhan", description: "Kenali bagian tumbuhan & fungsinya", emoji: "🌱", islandId: "sd-ipa" },
      { id: "solar-system", title: "Tata Surya", description: "Urutkan planet dari Matahari", emoji: "🪐", islandId: "sd-ipa" },
    ],
  },
  {
    id: "sd-logika",
    title: "Zona Logika & Coding",
    subtitle: "Berpikir terstruktur seperti programmer cilik",
    emoji: "💻",
    color: "bg-sun",
    bgFrom: "#FFF1B8",
    bgTo: "#FFD23F",
    ageGroup: "sd",
    games: [
      { id: "block-code", title: "Block Code", description: "Susun perintah agar karakter sampai tujuan", emoji: "🤖", islandId: "sd-logika" },
      { id: "pattern-next", title: "Pola Lanjutan", description: "Lanjutkan urutan angka atau bentuk", emoji: "🔁", islandId: "sd-logika" },
      { id: "odd-one-out", title: "Yang Berbeda", description: "Pilih satu hal yang berbeda dari kelompok", emoji: "🎯", islandId: "sd-logika" },
      { id: "riddle-quiz", title: "Tebak-tebakan", description: "Pecahkan teka-teki yang menggelitik otak", emoji: "🧠", islandId: "sd-logika" },
    ],
  },
  {
    id: "sd-geografi",
    title: "Zona Geografi Indonesia",
    subtitle: "Jelajah Nusantara dari Sabang sampai Merauke",
    emoji: "🗺️",
    color: "bg-grass",
    bgFrom: "#FFE3C2",
    bgTo: "#FFB37C",
    ageGroup: "sd",
    games: [
      { id: "province-capital", title: "Tebak Ibukota", description: "Cocokkan provinsi dengan ibukotanya", emoji: "🏙️", islandId: "sd-geografi" },
      { id: "traditional-knowledge", title: "Khas Daerah", description: "Kenali baju adat, rumah, & makanan khas", emoji: "🎭", islandId: "sd-geografi" },
      { id: "island-spotting", title: "Pulau Indonesia", description: "Tebak pulau dari ciri khasnya", emoji: "🏝️", islandId: "sd-geografi" },
      { id: "neighbor-countries", title: "Negara Tetangga", description: "Kenali negara tetangga ASEAN", emoji: "🌏", islandId: "sd-geografi" },
    ],
  },
  {
    id: "sd-sejarah",
    title: "Zona Sejarah",
    subtitle: "Pahlawan dan peristiwa penting Indonesia",
    emoji: "🏛️",
    color: "bg-cherry",
    bgFrom: "#FFD4D4",
    bgTo: "#FF9B9B",
    ageGroup: "sd",
    games: [
      { id: "hero-quiz", title: "Pahlawan Kita", description: "Kenali pahlawan dan jasa-jasanya", emoji: "🦸", islandId: "sd-sejarah" },
      { id: "timeline-sort", title: "Garis Waktu", description: "Urutkan peristiwa sejarah dari awal", emoji: "⏳", islandId: "sd-sejarah" },
      { id: "heritage-match", title: "Warisan Budaya", description: "Cocokkan candi & warisan dengan asalnya", emoji: "🏯", islandId: "sd-sejarah" },
      { id: "national-symbols", title: "Simbol Negara", description: "Pelajari Garuda, Pancasila, & lambang", emoji: "🦅", islandId: "sd-sejarah" },
    ],
  },
  {
    id: "sd-cerita",
    title: "Zona Cerita",
    subtitle: "Petualangan dengan pilihan & tantangan cepat",
    emoji: "📜",
    color: "bg-lavender",
    bgFrom: "#E5DCFF",
    bgTo: "#A88BFF",
    ageGroup: "sd",
    games: [
      { id: "branching-story", title: "Cerita Pilihan", description: "Pilih jalan ceritamu sendiri", emoji: "🌟", islandId: "sd-cerita" },
      { id: "speed-quiz", title: "Kuis Kilat", description: "Jawab sebanyak mungkin dalam 60 detik", emoji: "⚡", islandId: "sd-cerita" },
      { id: "proverb-quiz", title: "Peribahasa", description: "Tebak makna peribahasa Indonesia", emoji: "💭", islandId: "sd-cerita" },
      { id: "emotion-scene", title: "Tebak Perasaan", description: "Pilih perasaan tokoh dari situasinya", emoji: "😊", islandId: "sd-cerita" },
    ],
  },
];

export const ALL_GAMES: GameMeta[] = ISLANDS.flatMap((i) => i.games);

export function getIsland(id: IslandId): IslandMeta | undefined {
  return ISLANDS.find((i) => i.id === id);
}

export function getGame(id: GameId): GameMeta | undefined {
  return ALL_GAMES.find((g) => g.id === id);
}

export function islandsForAge(ageGroup: "tk" | "sd-awal" | "sd-akhir"): IslandMeta[] {
  if (ageGroup === "tk") return ISLANDS.filter((i) => i.ageGroup === "tk");
  return ISLANDS.filter((i) => i.ageGroup === "sd");
}
