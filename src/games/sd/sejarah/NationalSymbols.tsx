import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface Symbol {
  prompt: string;
  emoji: string;
  correct: string;
  distractors: string[];
  explanation: string;
}

const POOL: Symbol[] = [
  {
    prompt: "Apa lambang negara Indonesia?",
    emoji: "🦅",
    correct: "Garuda Pancasila",
    distractors: ["Burung Hantu", "Burung Cenderawasih", "Singa"],
    explanation: "Garuda Pancasila adalah lambang resmi negara Indonesia.",
  },
  {
    prompt: "Berapa bulu sayap Garuda Pancasila?",
    emoji: "🪶",
    correct: "17 helai",
    distractors: ["8 helai", "45 helai", "12 helai"],
    explanation: "17 helai bulu sayap melambangkan tanggal 17 Agustus.",
  },
  {
    prompt: "Berapa bulu ekor Garuda?",
    emoji: "🪶",
    correct: "8 helai",
    distractors: ["17 helai", "45 helai", "5 helai"],
    explanation: "8 helai bulu ekor melambangkan bulan Agustus (bulan ke-8).",
  },
  {
    prompt: "Apa semboyan Garuda Pancasila?",
    emoji: "📜",
    correct: "Bhinneka Tunggal Ika",
    distractors: ["Merdeka atau Mati", "Bagimu Negeri", "Bersatu Kita Teguh"],
    explanation: "Bhinneka Tunggal Ika artinya 'berbeda-beda tetapi tetap satu'.",
  },
  {
    prompt: "Apa lambang sila ke-1 Pancasila?",
    emoji: "⭐",
    correct: "Bintang",
    distractors: ["Rantai", "Pohon Beringin", "Kepala Banteng"],
    explanation: "Bintang melambangkan Ketuhanan Yang Maha Esa.",
  },
  {
    prompt: "Apa lambang sila ke-3 Pancasila?",
    emoji: "🌳",
    correct: "Pohon Beringin",
    distractors: ["Bintang", "Padi & Kapas", "Banteng"],
    explanation: "Pohon Beringin melambangkan Persatuan Indonesia.",
  },
  {
    prompt: "Lagu kebangsaan Indonesia adalah?",
    emoji: "🎵",
    correct: "Indonesia Raya",
    distractors: ["Garuda Pancasila", "Halo-Halo Bandung", "Bagimu Negeri"],
    explanation: "Indonesia Raya diciptakan oleh W.R. Supratman.",
  },
  {
    prompt: "Bahasa nasional Indonesia adalah?",
    emoji: "🗣️",
    correct: "Bahasa Indonesia",
    distractors: ["Bahasa Jawa", "Bahasa Melayu", "Bahasa Sunda"],
    explanation: "Diakui sebagai bahasa nasional dalam Sumpah Pemuda 1928.",
  },
  {
    prompt: "Warna bendera Indonesia?",
    emoji: "🇮🇩",
    correct: "Merah Putih",
    distractors: ["Merah Biru", "Merah Kuning", "Putih Hijau"],
    explanation: "Merah berarti berani, putih berarti suci.",
  },
  {
    prompt: "Mata uang Indonesia adalah?",
    emoji: "💰",
    correct: "Rupiah",
    distractors: ["Ringgit", "Dollar", "Yen"],
    explanation: "Rupiah disingkat Rp.",
  },
  // Tambahan
  {
    prompt: "Apa lambang sila ke-2 Pancasila?",
    emoji: "⛓️",
    correct: "Rantai",
    distractors: ["Bintang", "Padi & Kapas", "Banteng"],
    explanation: "Rantai melambangkan Kemanusiaan yang Adil dan Beradab.",
  },
  {
    prompt: "Apa lambang sila ke-4 Pancasila?",
    emoji: "🐃",
    correct: "Kepala Banteng",
    distractors: ["Beringin", "Bintang", "Rantai"],
    explanation: "Kepala Banteng melambangkan Kerakyatan yang dipimpin oleh hikmat kebijaksanaan.",
  },
  {
    prompt: "Apa lambang sila ke-5 Pancasila?",
    emoji: "🌾",
    correct: "Padi & Kapas",
    distractors: ["Bintang", "Banteng", "Beringin"],
    explanation: "Padi & Kapas melambangkan Keadilan Sosial bagi seluruh rakyat Indonesia.",
  },
  {
    prompt: "Pencipta lagu Indonesia Raya adalah?",
    emoji: "🎼",
    correct: "W.R. Supratman",
    distractors: ["Ismail Marzuki", "C. Simanjuntak", "Kusbini"],
    explanation: "Wage Rudolf Supratman menciptakan Indonesia Raya tahun 1928.",
  },
  {
    prompt: "Hari kemerdekaan Indonesia diperingati setiap?",
    emoji: "🎉",
    correct: "17 Agustus",
    distractors: ["10 November", "1 Juni", "28 Oktober"],
    explanation: "Indonesia merdeka pada 17 Agustus 1945.",
  },
  {
    prompt: "Hari Pahlawan diperingati setiap?",
    emoji: "🪖",
    correct: "10 November",
    distractors: ["17 Agustus", "20 Mei", "1 Juni"],
    explanation: "Memperingati Pertempuran Surabaya 10 November 1945.",
  },
  {
    prompt: "Hari Lahir Pancasila diperingati setiap?",
    emoji: "📅",
    correct: "1 Juni",
    distractors: ["17 Agustus", "28 Oktober", "10 November"],
    explanation: "Soekarno mengusulkan Pancasila pada 1 Juni 1945.",
  },
  {
    prompt: "Hari Sumpah Pemuda diperingati setiap?",
    emoji: "🤝",
    correct: "28 Oktober",
    distractors: ["20 Mei", "1 Juni", "10 November"],
    explanation: "Sumpah Pemuda dideklarasikan 28 Oktober 1928.",
  },
  {
    prompt: "Hari Kebangkitan Nasional diperingati setiap?",
    emoji: "🌅",
    correct: "20 Mei",
    distractors: ["17 Agustus", "1 Juni", "28 Oktober"],
    explanation: "Memperingati berdirinya Budi Utomo 20 Mei 1908.",
  },
  {
    prompt: "Apa makna warna merah pada bendera?",
    emoji: "🟥",
    correct: "Berani",
    distractors: ["Suci", "Subur", "Damai"],
    explanation: "Merah artinya berani, Putih artinya suci.",
  },
  {
    prompt: "Apa makna warna putih pada bendera?",
    emoji: "⬜",
    correct: "Suci",
    distractors: ["Berani", "Subur", "Damai"],
    explanation: "Putih artinya suci, Merah artinya berani.",
  },
  {
    prompt: "Burung Garuda memegang pita bertuliskan?",
    emoji: "📜",
    correct: "Bhinneka Tunggal Ika",
    distractors: ["Pancasila", "Indonesia Raya", "Tut Wuri Handayani"],
    explanation: "Pita di kaki Garuda bertuliskan semboyan negara.",
  },
  {
    prompt: "Berapa jumlah sila Pancasila?",
    emoji: "🌟",
    correct: "5",
    distractors: ["3", "4", "6"],
    explanation: "Pancasila terdiri dari 5 sila.",
  },
  {
    prompt: "Bahasa apa yang dipakai dalam semboyan 'Bhinneka Tunggal Ika'?",
    emoji: "📖",
    correct: "Sansekerta/Jawa Kuno",
    distractors: ["Bahasa Indonesia", "Bahasa Inggris", "Bahasa Melayu"],
    explanation: "Diambil dari Kakawin Sutasoma karya Mpu Tantular.",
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
  return picks.map((p, i) => {
    const opts = shuffle([p.correct, ...p.distractors]);
    return {
      id: `ns-${i}`,
      hero: <div className="text-7xl text-center">{p.emoji}</div>,
      prompt: <span>{p.prompt}</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(p.correct),
      explanation: p.explanation,
    };
  });
}

export function NationalSymbols() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="national-symbols"
      title="Simbol Negara"
      tutorial={<>Pelajari lambang negara Garuda Pancasila, semboyan, dan simbol-simbol penting Indonesia.</>}
      questions={questions}
    />
  );
}
