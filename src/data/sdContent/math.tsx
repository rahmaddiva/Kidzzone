import type { AgeGroup } from "@/types";
import type { QuizQuestion } from "@/games/shared/QuizGame";
import type { InputQuestion } from "@/games/shared/InputAnswerGame";

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ─────── Quick Math (numpad) ───────

export function buildQuickMathQuestions(age: AgeGroup): InputQuestion[] {
  const count = 8;
  const list: InputQuestion[] = [];
  for (let i = 0; i < count; i++) {
    list.push(buildOneMath(age, i));
  }
  return list;
}

function buildOneMath(age: AgeGroup, i: number): InputQuestion {
  // Variasi operator berdasar usia
  if (age === "sd-akhir") {
    const r = i % 4;
    if (r === 0) {
      const a = rand(11, 25);
      const b = rand(2, 9);
      return mkInput(`${a} × ${b}`, String(a * b), "🧮");
    }
    if (r === 1) {
      const b = rand(2, 9);
      const c = rand(2, 9);
      const a = b * c;
      return mkInput(`${a} ÷ ${b}`, String(c), "➗");
    }
    if (r === 2) {
      // Pecahan dasar: ½ + ¼ = ¾  → kita gunakan jawaban "3/4"
      const fractions = [
        { q: "½ + ¼", a: "3/4" },
        { q: "½ + ½", a: "1" },
        { q: "¾ - ¼", a: "1/2" },
        { q: "¼ + ¼", a: "1/2" },
        { q: "1 - ¼", a: "3/4" },
      ];
      const f = fractions[i % fractions.length];
      return mkInput(f.q, f.a, "🍕", "Tulis dengan format seperti '3/4'");
    }
    // r === 3: subtraction 3 digit
    const a = rand(120, 350);
    const b = rand(20, a - 1);
    return mkInput(`${a} − ${b}`, String(a - b), "✏️");
  }
  // SD Awal
  const r = i % 3;
  if (r === 0) {
    const a = rand(10, 50);
    const b = rand(2, 30);
    return mkInput(`${a} + ${b}`, String(a + b), "➕");
  }
  if (r === 1) {
    const a = rand(20, 60);
    const b = rand(2, a - 1);
    return mkInput(`${a} − ${b}`, String(a - b), "➖");
  }
  const a = rand(2, 9);
  const b = rand(2, 10);
  return mkInput(`${a} × ${b}`, String(a * b), "✖️");
}

function mkInput(prompt: string, answer: string, emoji: string, hint?: string): InputQuestion {
  return {
    id: `q-${prompt}-${Math.random().toString(36).slice(2, 6)}`,
    prompt: (
      <span>
        <span className="mr-2">{emoji}</span>
        {prompt} = ?
      </span>
    ),
    answer,
    mode: "numeric",
    hint,
  };
}

// ─────── Word Problem (multiple choice) ───────

const STORIES_AWAL = [
  {
    text: "Andi punya 8 kelereng. Adiknya memberi 5 kelereng lagi. Berapa kelereng Andi sekarang?",
    answer: 13,
    distractors: [12, 14, 15],
  },
  {
    text: "Di kelas ada 24 anak. 9 anak laki-laki. Berapa anak perempuannya?",
    answer: 15,
    distractors: [13, 14, 16],
  },
  {
    text: "Ibu membeli 6 kotak telur. Setiap kotak berisi 10 telur. Berapa total telur?",
    answer: 60,
    distractors: [16, 50, 70],
  },
  {
    text: "Toni punya Rp20.000. Ia membeli buku Rp7.000. Berapa sisa uangnya?",
    answer: 13000,
    distractors: [12000, 14000, 27000],
  },
  {
    text: "Pak Tani memetik 30 mangga, lalu memetik 12 lagi. Berapa total mangga?",
    answer: 42,
    distractors: [38, 40, 52],
  },
  {
    text: "Sebuah pita panjangnya 45 cm, dipotong 18 cm. Berapa sisa pita?",
    answer: 27,
    distractors: [23, 25, 63],
  },
  {
    text: "Sari memiliki 3 kotak permen, setiap kotak berisi 7 permen. Berapa total permen?",
    answer: 21,
    distractors: [10, 18, 24],
  },
  {
    text: "Di taman ada 18 bunga merah dan 14 bunga kuning. Berapa total bunga di taman?",
    answer: 32,
    distractors: [28, 30, 34],
  },
  {
    text: "Ali berumur 9 tahun. Kakaknya 6 tahun lebih tua. Berapa umur kakaknya?",
    answer: 15,
    distractors: [13, 14, 16],
  },
  {
    text: "Sebuah bus berisi 40 penumpang. Di halte berikutnya 8 turun, 5 naik. Berapa penumpang sekarang?",
    answer: 37,
    distractors: [35, 38, 53],
  },
  {
    text: "Rina menabung Rp5.000 setiap hari. Berapa tabungannya setelah 7 hari?",
    answer: 35000,
    distractors: [12000, 30000, 42000],
  },
  {
    text: "Doni punya 50 stiker. Ia memberi 12 stiker ke teman. Berapa stiker Doni sekarang?",
    answer: 38,
    distractors: [32, 42, 62],
  },
  {
    text: "Sebuah kotak berisi 4 baris kue, setiap baris 5 kue. Berapa total kue?",
    answer: 20,
    distractors: [9, 16, 24],
  },
  {
    text: "Dani mempunyai 36 kelereng. Ia membaginya rata kepada 4 teman. Berapa kelereng tiap teman?",
    answer: 9,
    distractors: [6, 8, 10],
  },
  {
    text: "Buku tulis seharga Rp3.000 per buah. Berapa harga 8 buku?",
    answer: 24000,
    distractors: [11000, 21000, 26000],
  },
];

const STORIES_AKHIR = [
  {
    text: "Sebuah kotak berisi 4 paket kue, setiap paket berisi 12 kue. Jika 8 kue dimakan, berapa sisa kue?",
    answer: 40,
    distractors: [36, 44, 48],
  },
  {
    text: "Kebun memiliki 6 baris pohon mangga, setiap baris 15 pohon. Berapa total pohon mangga?",
    answer: 90,
    distractors: [21, 75, 96],
  },
  {
    text: "Sebuah toko menjual 3 jenis roti dengan harga Rp4.500, Rp6.000, Rp7.500. Berapa total ketiga roti?",
    answer: 18000,
    distractors: [13500, 17000, 19500],
  },
  {
    text: "Sebuah pita panjangnya 1 meter, dibagi 4 sama panjang. Berapa cm setiap potongan?",
    answer: 25,
    distractors: [20, 30, 40],
  },
  {
    text: "Ali berlari 1.250 m. Budi berlari 850 m. Berapa selisihnya?",
    answer: 400,
    distractors: [300, 450, 2100],
  },
  {
    text: "Sebuah lift turun 5 lantai dari lantai 12. Sekarang ada di lantai berapa?",
    answer: 7,
    distractors: [6, 8, 17],
  },
  {
    text: "Pak Hasan membeli 144 telur. Setiap rak berisi 12 telur. Berapa rak yang dibutuhkan?",
    answer: 12,
    distractors: [10, 14, 132],
  },
  {
    text: "Sebuah pesta dihadiri 84 anak. Mereka dibagi menjadi 6 kelompok sama besar. Berapa anak per kelompok?",
    answer: 14,
    distractors: [12, 13, 16],
  },
  {
    text: "Toko menjual 250 baju di pagi hari dan 175 di siang hari. Berapa total baju yang terjual?",
    answer: 425,
    distractors: [325, 405, 475],
  },
  {
    text: "Suhu di gunung pagi hari 8°C, lalu naik 5°C dan turun lagi 9°C di malam hari. Berapa suhu malam?",
    answer: 4,
    distractors: [-4, 2, 12],
  },
  {
    text: "Sebuah kotak berisi 240 kelereng. Bila ¼-nya merah, berapa kelereng merah?",
    answer: 60,
    distractors: [40, 80, 120],
  },
  {
    text: "Sepeda motor dapat menempuh 45 km/jam. Berapa km dalam 4 jam?",
    answer: 180,
    distractors: [49, 90, 200],
  },
  {
    text: "Taman seluas 144 m². Bila berbentuk persegi, berapa panjang sisinya?",
    answer: 12,
    distractors: [11, 13, 36],
  },
  {
    text: "Buku Rina 96 halaman. Ia sudah baca ⅔-nya. Berapa halaman yang sudah dibaca?",
    answer: 64,
    distractors: [32, 48, 72],
  },
  {
    text: "Pak Joni panen 750 kg padi. Ia jual 480 kg dengan harga Rp9.000/kg. Berapa hasil jualnya?",
    answer: 4320000,
    distractors: [4032000, 4500000, 6750000],
  },
  {
    text: "Tiga teman patungan Rp45.000 untuk hadiah. Berapa kontribusi masing-masing?",
    answer: 15000,
    distractors: [12000, 13500, 22500],
  },
];

export function buildWordProblemQuestions(age: AgeGroup): QuizQuestion[] {
  const pool = age === "sd-akhir" ? STORIES_AKHIR : STORIES_AWAL;
  return shuffle(pool)
    .slice(0, 6)
    .map((s, i) => {
      const opts = shuffle([s.answer, ...s.distractors]);
      return {
        id: `wp-${i}`,
        hero: (
          <div className="bg-cream border-2 border-bark/15 rounded-2xl p-3 text-stone-700 font-semibold text-base sm:text-lg leading-relaxed">
            {s.text}
          </div>
        ),
        prompt: "Berapa jawabannya?",
        options: opts.map((v) => ({ label: formatNum(v) })),
        correctIndex: opts.indexOf(s.answer),
      } satisfies QuizQuestion;
    });
}

function formatNum(n: number) {
  if (n >= 1000) return n.toLocaleString("id-ID");
  return String(n);
}
