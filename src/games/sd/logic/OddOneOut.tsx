import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface OddRound {
  prompt: string;
  group: string[];
  odd: string;
  reason: string;
}

const POOL: OddRound[] = [
  { prompt: "Mana yang berbeda? (kategori hewan)", group: ["🐱 Kucing", "🐶 Anjing", "🐰 Kelinci", "🍎 Apel"], odd: "🍎 Apel", reason: "Apel adalah buah, bukan hewan." },
  { prompt: "Mana yang berbeda? (alat transportasi)", group: ["🚗 Mobil", "✈️ Pesawat", "🍌 Pisang", "🚲 Sepeda"], odd: "🍌 Pisang", reason: "Pisang adalah buah." },
  { prompt: "Mana yang berbeda? (perabot)", group: ["🪑 Kursi", "🛏️ Kasur", "🐟 Ikan", "📺 TV"], odd: "🐟 Ikan", reason: "Ikan adalah hewan, bukan perabot." },
  { prompt: "Mana yang bukan buah?", group: ["🍇 Anggur", "🥭 Mangga", "🥕 Wortel", "🍑 Persik"], odd: "🥕 Wortel", reason: "Wortel adalah sayur." },
  { prompt: "Mana bilangan yang ganjil?", group: ["2", "4", "6", "7"], odd: "7", reason: "7 adalah ganjil, sisanya genap." },
  { prompt: "Mana bilangan kelipatan 5?", group: ["3", "8", "10", "12"], odd: "10", reason: "10 = 2 × 5." },
  { prompt: "Mana yang bukan warna primer?", group: ["Merah", "Biru", "Kuning", "Hijau"], odd: "Hijau", reason: "Hijau hasil campuran biru + kuning." },
  { prompt: "Mana yang bukan benua?", group: ["Asia", "Eropa", "Antartika", "Indonesia"], odd: "Indonesia", reason: "Indonesia adalah negara." },
  { prompt: "Mana yang bukan planet?", group: ["Bumi", "Mars", "Bulan", "Venus"], odd: "Bulan", reason: "Bulan adalah satelit Bumi." },
  { prompt: "Mana yang bukan alat musik?", group: ["🎸 Gitar", "🥁 Drum", "🎺 Trompet", "🍕 Pizza"], odd: "🍕 Pizza", reason: "Pizza adalah makanan." },
  { prompt: "Mana yang bukan hari kerja?", group: ["Senin", "Rabu", "Minggu", "Jumat"], odd: "Minggu", reason: "Minggu adalah hari libur." },
  { prompt: "Mana yang bukan angka prima?", group: ["2", "3", "5", "9"], odd: "9", reason: "9 = 3 × 3, jadi tidak prima." },
  // Tambahan
  { prompt: "Mana yang bukan sayuran?", group: ["🥕 Wortel", "🥒 Mentimun", "🍓 Stroberi", "🥬 Bayam"], odd: "🍓 Stroberi", reason: "Stroberi adalah buah." },
  { prompt: "Mana yang bukan logam?", group: ["Besi", "Emas", "Tembaga", "Plastik"], odd: "Plastik", reason: "Plastik adalah bahan sintetis, bukan logam." },
  { prompt: "Mana hewan yang bertelur?", group: ["🦅 Elang", "🐳 Paus", "🐄 Sapi", "🐅 Harimau"], odd: "🦅 Elang", reason: "Elang bertelur, sisanya melahirkan." },
  { prompt: "Mana yang bukan hewan reptil?", group: ["🐊 Buaya", "🐢 Kura-kura", "🐍 Ular", "🐸 Katak"], odd: "🐸 Katak", reason: "Katak adalah amfibi." },
  { prompt: "Mana yang bukan benda gas?", group: ["Udara", "Asap", "Air", "Uap"], odd: "Air", reason: "Air adalah benda cair." },
  { prompt: "Mana yang bukan alat tulis?", group: ["✏️ Pensil", "🖊️ Pulpen", "📏 Penggaris", "🍴 Garpu"], odd: "🍴 Garpu", reason: "Garpu adalah alat makan." },
  { prompt: "Mana yang bukan musim?", group: ["Hujan", "Kemarau", "Salju", "Pelangi"], odd: "Pelangi", reason: "Pelangi adalah fenomena, bukan musim." },
  { prompt: "Mana bilangan terkecil?", group: ["27", "13", "55", "8"], odd: "8", reason: "8 paling kecil di antara pilihan." },
  { prompt: "Mana bilangan terbesar?", group: ["32", "17", "89", "45"], odd: "89", reason: "89 paling besar." },
  { prompt: "Mana yang bukan profesi?", group: ["Dokter", "Guru", "Polisi", "Apel"], odd: "Apel", reason: "Apel adalah buah, bukan profesi." },
  { prompt: "Mana yang bukan organ tubuh?", group: ["Jantung", "Paru-paru", "Sepatu", "Ginjal"], odd: "Sepatu", reason: "Sepatu bukan organ tubuh." },
  { prompt: "Mana yang bukan hewan air?", group: ["🐠 Ikan", "🦐 Udang", "🐢 Kura-kura", "🐅 Harimau"], odd: "🐅 Harimau", reason: "Harimau hidup di darat." },
  { prompt: "Mana yang bukan bagian tumbuhan?", group: ["Daun", "Batang", "Akar", "Sayap"], odd: "Sayap", reason: "Sayap milik hewan." },
  { prompt: "Mana yang bukan permainan tradisional?", group: ["Congklak", "Engklek", "Petak Umpet", "PlayStation"], odd: "PlayStation", reason: "PlayStation adalah permainan modern." },
  { prompt: "Mana yang bukan makanan pokok?", group: ["Nasi", "Roti", "Kentang", "Permen"], odd: "Permen", reason: "Permen adalah camilan, bukan makanan pokok." },
  { prompt: "Mana yang bukan sumber energi?", group: ["Matahari", "Air", "Angin", "Pasir"], odd: "Pasir", reason: "Pasir bukan sumber energi." },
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
    const opts = shuffle(p.group);
    return {
      id: `oo-${i}`,
      prompt: <span>{p.prompt}</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(p.odd),
      explanation: p.reason,
    };
  });
}

export function OddOneOut() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="odd-one-out"
      title="Yang Berbeda"
      tutorial={<>Lihat 4 hal, pilih satu yang <b>berbeda</b> dari yang lain. Pikir kategori yang menghubungkannya!</>}
      questions={questions}
    />
  );
}
