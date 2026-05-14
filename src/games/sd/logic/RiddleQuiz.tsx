import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface Riddle {
  q: string;
  emoji: string;
  answer: string;
  distractors: string[];
}

const POOL: Riddle[] = [
  // Original 10
  { q: "Aku bisa terbang tanpa sayap, menangis tanpa mata. Aku adalah?", emoji: "💭", answer: "Awan", distractors: ["Burung", "Pesawat", "Kupu-kupu"] },
  { q: "Punya kepala tapi tidak bertubuh, punya mahkota tapi bukan raja. Aku adalah?", emoji: "👑", answer: "Korek api", distractors: ["Boneka", "Topi", "Kaca"] },
  { q: "Semakin banyak kamu ambil, semakin besar aku. Aku adalah?", emoji: "🕳️", answer: "Lubang", distractors: ["Air", "Pasir", "Bayangan"] },
  { q: "Aku punya banyak gigi tapi tak bisa menggigit. Aku adalah?", emoji: "🪥", answer: "Sisir", distractors: ["Hiu", "Pisau", "Kuda nil"] },
  { q: "Aku selalu di depanmu tapi tak pernah bisa kau lihat. Aku adalah?", emoji: "🕐", answer: "Masa depan", distractors: ["Bayangan", "Mata", "Kaca"] },
  { q: "Aku ringan seperti bulu tapi tak bisa kau pegang lama. Aku adalah?", emoji: "🌬️", answer: "Napas", distractors: ["Awan", "Angin", "Asap"] },
  { q: "Apa yang bisa naik tapi tak pernah turun?", emoji: "📈", answer: "Umur", distractors: ["Bola", "Hujan", "Daun"] },
  { q: "Apa yang basah saat dijemur?", emoji: "🧺", answer: "Handuk", distractors: ["Pakaian", "Kertas", "Roti"] },
  { q: "Apa yang punya mata tapi tidak bisa melihat?", emoji: "🌀", answer: "Badai/Topan", distractors: ["Mata uang", "Boneka", "Mata kaki"] },
  { q: "Aku akan pecah jika kamu sebut namaku. Aku adalah?", emoji: "🤫", answer: "Keheningan", distractors: ["Telur", "Kaca", "Cermin"] },
  // Tambahan
  { q: "Apa yang penuh lubang tapi masih bisa menampung air?", emoji: "🧽", answer: "Spons", distractors: ["Saringan", "Ember bocor", "Kain basah"] },
  { q: "Aku bisa berlari tapi tidak punya kaki. Aku adalah?", emoji: "💧", answer: "Air", distractors: ["Mobil", "Kuda", "Cahaya"] },
  { q: "Apa yang punya kunci tapi tidak bisa membuka pintu?", emoji: "🎹", answer: "Piano", distractors: ["Buku catatan", "Kotak surat", "Sepatu"] },
  { q: "Aku dipakai untuk menulis tapi bukan tangan. Aku adalah?", emoji: "✏️", answer: "Pensil", distractors: ["Komputer", "Mata", "Tinta"] },
  { q: "Apa yang selalu berjalan tapi tetap di tempat?", emoji: "⏰", answer: "Jam dinding", distractors: ["Gunung", "Air", "Pohon"] },
  { q: "Aku punya kota tapi tidak ada rumah, punya gunung tapi tidak ada pohon. Aku adalah?", emoji: "🗺️", answer: "Peta", distractors: ["Buku", "Globe", "Lukisan"] },
  { q: "Apa yang akan habis kalau kamu bagi?", emoji: "🤐", answer: "Rahasia", distractors: ["Kue", "Air", "Uang"] },
  { q: "Hewan apa yang berkaki empat tapi tidak punya tulang?", emoji: "🪑", answer: "Meja/Kursi (mainan)", distractors: ["Cacing", "Sapi", "Belalang"] },
  { q: "Apa yang naik kalau hujan dan turun kalau panas?", emoji: "☂️", answer: "Payung", distractors: ["Bunga", "Awan", "Termometer"] },
  { q: "Apa yang dingin di luar tapi panas di dalam?", emoji: "🌶️", answer: "Cabai", distractors: ["Es krim", "Kompor", "Lampu"] },
  { q: "Apa yang berwarna putih saat kotor dan hitam saat bersih?", emoji: "🪜", answer: "Papan tulis", distractors: ["Pakaian", "Sepatu", "Cermin"] },
  { q: "Apa yang punya banyak halaman tapi tidak punya pintu?", emoji: "📖", answer: "Buku", distractors: ["Rumah", "Web", "Kalender"] },
  { q: "Apa yang ditemukan di tengah air tapi bukan air?", emoji: "🌊", answer: "Huruf 'A'", distractors: ["Pulau", "Kapal", "Ikan"] },
  { q: "Aku bisa lebih besar dari gajah tapi seringan bulu. Aku adalah?", emoji: "🌫️", answer: "Bayangan gajah", distractors: ["Awan", "Asap", "Suara"] },
  { q: "Apa yang punya wajah tapi tidak bisa tersenyum?", emoji: "🪙", answer: "Koin/Jam", distractors: ["Boneka", "Patung", "Topeng"] },
  { q: "Apa yang turun tapi tidak pernah naik lagi?", emoji: "🌧️", answer: "Hujan", distractors: ["Bola", "Suara", "Pesawat"] },
  { q: "Apa yang bisa dipotong tapi tidak terbelah?", emoji: "💧", answer: "Air", distractors: ["Roti", "Kayu", "Kertas"] },
  { q: "Apa yang berjalan dengan kepala di bawah?", emoji: "🔨", answer: "Paku", distractors: ["Lampu", "Pensil", "Bayi"] },
  { q: "Aku terbuat dari air tapi mati kalau kena air. Aku adalah?", emoji: "🧊", answer: "Es", distractors: ["Garam", "Gula", "Awan"] },
  { q: "Aku bisa tertangkap tapi tidak bisa dilempar. Aku adalah?", emoji: "🤧", answer: "Pilek/Flu", distractors: ["Bola", "Ikan", "Kupu-kupu"] },
  { q: "Apa yang menjadi lebih basah saat mengeringkan?", emoji: "🧻", answer: "Handuk", distractors: ["Spons", "Tisu", "Sapu"] },
  { q: "Aku punya leher tapi tidak punya kepala. Aku adalah?", emoji: "🍾", answer: "Botol", distractors: ["Topi", "Baju", "Sapu"] },
  { q: "Apa yang lebih berat: 1 kg kapas atau 1 kg besi?", emoji: "⚖️", answer: "Sama berat", distractors: ["Kapas", "Besi", "Tidak ada"] },
  { q: "Hewan apa yang paling pintar di air?", emoji: "🐬", answer: "Lumba-lumba", distractors: ["Hiu", "Ikan mas", "Gurita"] },
  { q: "Apa yang lengket tapi enak dimakan?", emoji: "🍯", answer: "Madu", distractors: ["Lem", "Permen karet", "Garam"] },
  { q: "Apa yang punya tutup tapi bukan panci?", emoji: "🍶", answer: "Botol", distractors: ["Buku", "Topi", "Pintu"] },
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
    const opts = shuffle([p.answer, ...p.distractors]);
    return {
      id: `rq-${i}`,
      hero: <div className="text-7xl text-center">{p.emoji}</div>,
      prompt: <span className="italic">"{p.q}"</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(p.answer),
    };
  });
}

export function RiddleQuiz() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="riddle-quiz"
      title="Tebak-tebakan"
      tutorial={<>Pecahkan teka-teki yang menggelitik. Pikirkan baik-baik sebelum memilih jawabannya!</>}
      questions={questions}
    />
  );
}
