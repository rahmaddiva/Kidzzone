import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface Scene {
  scene: string;
  emoji: string;
  correct: { label: string; emoji: string };
  distractors: { label: string; emoji: string }[];
}

const POOL: Scene[] = [
  {
    scene: "Ulang tahunmu, dapat hadiah dari teman.",
    emoji: "🎁",
    correct: { label: "Senang", emoji: "😊" },
    distractors: [
      { label: "Sedih", emoji: "😢" },
      { label: "Takut", emoji: "😨" },
      { label: "Marah", emoji: "😠" },
    ],
  },
  {
    scene: "Kucing kesayanganmu sakit dan harus ke dokter.",
    emoji: "🐱",
    correct: { label: "Khawatir", emoji: "😟" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Bangga", emoji: "😎" },
      { label: "Gembira", emoji: "🤩" },
    ],
  },
  {
    scene: "Kamu jatuh dari sepeda dan lututmu lecet.",
    emoji: "🚲",
    correct: { label: "Sakit & sedih", emoji: "😣" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Lapar", emoji: "🤤" },
      { label: "Bangga", emoji: "😎" },
    ],
  },
  {
    scene: "Saat presentasi, kamu lupa kata-kata.",
    emoji: "📋",
    correct: { label: "Malu", emoji: "😳" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Marah", emoji: "😠" },
      { label: "Mengantuk", emoji: "😴" },
    ],
  },
  {
    scene: "Adikmu memecahkan vas kesayanganmu.",
    emoji: "🏺",
    correct: { label: "Marah", emoji: "😠" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Lega", emoji: "😌" },
      { label: "Kantuk", emoji: "😴" },
    ],
  },
  {
    scene: "Kamu menonton film hantu sendirian malam-malam.",
    emoji: "👻",
    correct: { label: "Takut", emoji: "😨" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Bahagia", emoji: "🤗" },
      { label: "Lapar", emoji: "🤤" },
    ],
  },
  {
    scene: "Kamu menang lomba membaca puisi di sekolah.",
    emoji: "🏆",
    correct: { label: "Bangga", emoji: "😎" },
    distractors: [
      { label: "Sedih", emoji: "😢" },
      { label: "Marah", emoji: "😠" },
      { label: "Takut", emoji: "😨" },
    ],
  },
  {
    scene: "Kamu kehilangan dompet pemberian ayah.",
    emoji: "👛",
    correct: { label: "Sedih", emoji: "😢" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Mengantuk", emoji: "😴" },
      { label: "Bangga", emoji: "😎" },
    ],
  },
  {
    scene: "Teman lama yang sudah lama tidak bertemu datang berkunjung.",
    emoji: "👫",
    correct: { label: "Gembira", emoji: "🤩" },
    distractors: [
      { label: "Marah", emoji: "😠" },
      { label: "Sedih", emoji: "😢" },
      { label: "Takut", emoji: "😨" },
    ],
  },
  {
    scene: "Belajar matematika sampai larut malam, sangat lelah.",
    emoji: "📚",
    correct: { label: "Mengantuk", emoji: "😴" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Marah", emoji: "😠" },
      { label: "Bangga", emoji: "😎" },
    ],
  },
  // Tambahan
  {
    scene: "Kamu naik kelas dengan nilai bagus.",
    emoji: "📜",
    correct: { label: "Bangga", emoji: "😎" },
    distractors: [
      { label: "Sedih", emoji: "😢" },
      { label: "Takut", emoji: "😨" },
      { label: "Mengantuk", emoji: "😴" },
    ],
  },
  {
    scene: "Lampu mati dan rumah jadi gelap gulita.",
    emoji: "🕯️",
    correct: { label: "Takut", emoji: "😨" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Bangga", emoji: "😎" },
      { label: "Lapar", emoji: "🤤" },
    ],
  },
  {
    scene: "Hadiahmu ternyata buku yang sangat kamu inginkan.",
    emoji: "📚",
    correct: { label: "Senang", emoji: "😊" },
    distractors: [
      { label: "Sedih", emoji: "😢" },
      { label: "Marah", emoji: "😠" },
      { label: "Khawatir", emoji: "😟" },
    ],
  },
  {
    scene: "Temanmu mengejekmu di depan kelas.",
    emoji: "🗣️",
    correct: { label: "Sedih & marah", emoji: "😡" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Bangga", emoji: "😎" },
      { label: "Gembira", emoji: "🤩" },
    ],
  },
  {
    scene: "Selesai makan bakso favorit, perut kenyang.",
    emoji: "🍜",
    correct: { label: "Puas & lega", emoji: "😌" },
    distractors: [
      { label: "Lapar", emoji: "🤤" },
      { label: "Marah", emoji: "😠" },
      { label: "Sedih", emoji: "😢" },
    ],
  },
  {
    scene: "Bertemu badut di pesta ulang tahun.",
    emoji: "🤡",
    correct: { label: "Geli & lucu", emoji: "🤣" },
    distractors: [
      { label: "Sedih", emoji: "😢" },
      { label: "Mengantuk", emoji: "😴" },
      { label: "Lapar", emoji: "🤤" },
    ],
  },
  {
    scene: "Kakek-nenek datang berkunjung dari kampung.",
    emoji: "👴",
    correct: { label: "Gembira", emoji: "🤗" },
    distractors: [
      { label: "Marah", emoji: "😠" },
      { label: "Takut", emoji: "😨" },
      { label: "Mengantuk", emoji: "😴" },
    ],
  },
  {
    scene: "Tugas matematika sangat susah, kamu belum bisa.",
    emoji: "🧮",
    correct: { label: "Bingung", emoji: "🤔" },
    distractors: [
      { label: "Bangga", emoji: "😎" },
      { label: "Senang", emoji: "😊" },
      { label: "Gembira", emoji: "🤩" },
    ],
  },
  {
    scene: "Kamu lupa membawa PR ke sekolah.",
    emoji: "📒",
    correct: { label: "Cemas", emoji: "😟" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Bangga", emoji: "😎" },
      { label: "Mengantuk", emoji: "😴" },
    ],
  },
  {
    scene: "Adikmu berbuat baik dan menolongmu.",
    emoji: "🤝",
    correct: { label: "Terharu", emoji: "🥲" },
    distractors: [
      { label: "Marah", emoji: "😠" },
      { label: "Takut", emoji: "😨" },
      { label: "Lapar", emoji: "🤤" },
    ],
  },
  {
    scene: "Mengikuti lomba lari pertama kali, sebelum start.",
    emoji: "🏃",
    correct: { label: "Gugup", emoji: "😬" },
    distractors: [
      { label: "Mengantuk", emoji: "😴" },
      { label: "Lapar", emoji: "🤤" },
      { label: "Bangga", emoji: "😎" },
    ],
  },
  {
    scene: "Hujan turun saat jadwal piknik.",
    emoji: "🌧️",
    correct: { label: "Kecewa", emoji: "😞" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Bangga", emoji: "😎" },
      { label: "Mengantuk", emoji: "😴" },
    ],
  },
  {
    scene: "Mainanmu rusak setelah dipakai adik.",
    emoji: "🧸",
    correct: { label: "Kesal", emoji: "😤" },
    distractors: [
      { label: "Senang", emoji: "😊" },
      { label: "Bangga", emoji: "😎" },
      { label: "Mengantuk", emoji: "😴" },
    ],
  },
  {
    scene: "Hari libur, kamu tidur sampai siang.",
    emoji: "🛌",
    correct: { label: "Santai", emoji: "😌" },
    distractors: [
      { label: "Marah", emoji: "😠" },
      { label: "Takut", emoji: "😨" },
      { label: "Sedih", emoji: "😢" },
    ],
  },
  {
    scene: "Berdiri di panggung untuk bernyanyi.",
    emoji: "🎤",
    correct: { label: "Gugup", emoji: "😬" },
    distractors: [
      { label: "Mengantuk", emoji: "😴" },
      { label: "Lapar", emoji: "🤤" },
      { label: "Bosan", emoji: "😑" },
    ],
  },
  {
    scene: "Mendengar lagu favorit di radio.",
    emoji: "🎵",
    correct: { label: "Gembira", emoji: "🤩" },
    distractors: [
      { label: "Sedih", emoji: "😢" },
      { label: "Marah", emoji: "😠" },
      { label: "Takut", emoji: "😨" },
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
  const picks = shuffle(POOL).slice(0, 6);
  return picks.map((s, i) => {
    const opts = shuffle([s.correct, ...s.distractors]);
    return {
      id: `es-${i}`,
      hero: (
        <div className="bg-cream border-2 border-bark/15 rounded-2xl p-3 text-center">
          <div className="text-5xl">{s.emoji}</div>
          <div className="text-stone-700 mt-1">{s.scene}</div>
        </div>
      ),
      prompt: <span>Apa yang kamu rasakan?</span>,
      options: opts.map((o) => ({ label: o.label, emoji: o.emoji })),
      correctIndex: opts.findIndex((o) => o.label === s.correct.label),
    };
  });
}

export function EmotionScene() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="emotion-scene"
      title="Tebak Perasaan"
      tutorial={<>Setiap situasi membuat kita merasakan perasaan tertentu. Pilih perasaan yang paling tepat!</>}
      questions={questions}
    />
  );
}
