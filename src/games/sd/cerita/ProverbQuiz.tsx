import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface Proverb {
  saying: string;
  meaning: string;
  distractors: string[];
}

const POOL: Proverb[] = [
  // Original 10
  {
    saying: "Air tenang menghanyutkan",
    meaning: "Orang pendiam belum tentu lemah, bisa jadi sangat berilmu",
    distractors: [
      "Air mengalir ke tempat rendah",
      "Orang pendiam tidak punya teman",
      "Sungai tidak pernah berhenti",
    ],
  },
  {
    saying: "Berat sama dipikul, ringan sama dijinjing",
    meaning: "Bekerja sama dalam suka maupun duka",
    distractors: [
      "Setiap orang harus mandiri",
      "Beban berat hanya untuk yang kuat",
      "Tidak boleh meminta tolong",
    ],
  },
  {
    saying: "Bagai pinang dibelah dua",
    meaning: "Sangat mirip / serupa",
    distractors: [
      "Berbeda jauh sekali",
      "Pasangan suami istri",
      "Buah yang segar dan manis",
    ],
  },
  {
    saying: "Sekali merengkuh dayung dua tiga pulau terlampaui",
    meaning: "Sekali bertindak, banyak hal selesai",
    distractors: [
      "Pekerjaan harus dilakukan satu per satu",
      "Berlayar harus hati-hati",
      "Pulau Indonesia banyak sekali",
    ],
  },
  {
    saying: "Buah yang manis biasanya berulat",
    meaning: "Hal yang menarik biasanya menyimpan bahaya",
    distractors: [
      "Buah harus dicuci sebelum dimakan",
      "Buah selalu enak",
      "Hindari makan buah",
    ],
  },
  {
    saying: "Tong kosong nyaring bunyinya",
    meaning: "Orang yang banyak bicara biasanya sedikit ilmunya",
    distractors: [
      "Tong selalu berisik",
      "Suara keras tanda kekuatan",
      "Hemat suara saat bicara",
    ],
  },
  {
    saying: "Ada gula ada semut",
    meaning: "Di mana ada keuntungan, di situ banyak orang berdatangan",
    distractors: [
      "Semut suka manis",
      "Hindari gula agar tidak ada semut",
      "Gula berbahaya bagi semut",
    ],
  },
  {
    saying: "Bagai air di daun talas",
    meaning: "Tidak punya pendirian yang tetap",
    distractors: [
      "Daun yang menampung air",
      "Hujan yang deras",
      "Kebersihan adalah segalanya",
    ],
  },
  {
    saying: "Sedia payung sebelum hujan",
    meaning: "Bersiap sebelum kesulitan datang",
    distractors: [
      "Payung selalu dibawa",
      "Hujan tidak bisa diprediksi",
      "Beli payung baru saat hujan",
    ],
  },
  {
    saying: "Hemat pangkal kaya",
    meaning: "Berhemat akan membuat hidup makmur",
    distractors: [
      "Pangkal pohon tinggi",
      "Boros itu menyenangkan",
      "Kaya itu pasti hemat",
    ],
  },
  // Tambahan
  {
    saying: "Ringan sama dijinjing, berat sama dipikul",
    meaning: "Suka duka ditanggung bersama",
    distractors: [
      "Yang berat untuk yang kuat",
      "Beban dibawa sendiri",
      "Pekerjaan dibagi rata",
    ],
  },
  {
    saying: "Berakit-rakit ke hulu, berenang-renang ke tepian",
    meaning: "Bersusah dahulu, bersenang kemudian",
    distractors: [
      "Bersenang dulu sebelum kerja",
      "Naik rakit lebih baik dari berenang",
      "Hidup harus selalu santai",
    ],
  },
  {
    saying: "Karena nila setitik, rusak susu sebelanga",
    meaning: "Karena kesalahan kecil, hilang semua kebaikan",
    distractors: [
      "Susu mudah rusak",
      "Setitik nila bikin biru",
      "Hindari makan susu basi",
    ],
  },
  {
    saying: "Tak ada gading yang tak retak",
    meaning: "Tidak ada manusia yang sempurna",
    distractors: [
      "Gading gajah selalu rusak",
      "Setiap gajah punya gading",
      "Gading mahal tapi rapuh",
    ],
  },
  {
    saying: "Maju kena, mundur kena",
    meaning: "Setiap pilihan punya kesulitan",
    distractors: [
      "Lebih baik tidak bergerak",
      "Maju lebih baik dari mundur",
      "Pilih yang paling sulit",
    ],
  },
  {
    saying: "Lain ladang lain belalang",
    meaning: "Setiap daerah punya adat dan kebiasaan berbeda",
    distractors: [
      "Belalang banyak di sawah",
      "Pertanian bervariasi",
      "Hindari belalang di ladang",
    ],
  },
  {
    saying: "Sambil menyelam minum air",
    meaning: "Mengerjakan dua hal sekaligus",
    distractors: [
      "Berenang harus hati-hati",
      "Jangan minum air laut",
      "Menyelam bisa haus",
    ],
  },
  {
    saying: "Di mana bumi dipijak, di situ langit dijunjung",
    meaning: "Hormati adat tempat kita tinggal",
    distractors: [
      "Tinggal di tempat yang nyaman",
      "Langit selalu di atas",
      "Bumi sebagai tempat berpijak",
    ],
  },
  {
    saying: "Buah jatuh tidak jauh dari pohonnya",
    meaning: "Sifat anak biasanya seperti orang tuanya",
    distractors: [
      "Buah cepat membusuk di tanah",
      "Jaraknya tergantung angin",
      "Buah harus dipetik segera",
    ],
  },
  {
    saying: "Bagai katak dalam tempurung",
    meaning: "Wawasannya sempit, kurang pengetahuan",
    distractors: [
      "Hidup di tempat sempit",
      "Katak suka tempat lembab",
      "Tempurung melindungi katak",
    ],
  },
  {
    saying: "Banyak udang banyak garam, banyak orang banyak ragam",
    meaning: "Orang banyak punya pendapat dan watak yang berbeda-beda",
    distractors: [
      "Memasak butuh banyak bumbu",
      "Garam mahal di pasar",
      "Udang asin lebih lezat",
    ],
  },
  {
    saying: "Bagai api dalam sekam",
    meaning: "Bahaya yang tersembunyi tidak terlihat",
    distractors: [
      "Api kecil mudah padam",
      "Sekam bisa membakar padi",
      "Memasak nasi pakai sekam",
    ],
  },
  {
    saying: "Anjing menggonggong kafilah berlalu",
    meaning: "Tidak menghiraukan ejekan, terus berjalan",
    distractors: [
      "Anjing tidak berbahaya",
      "Kafilah jangan diganggu",
      "Hindari jalan ramai",
    ],
  },
  {
    saying: "Habis manis sepah dibuang",
    meaning: "Setelah selesai dipakai, lalu dilupakan",
    distractors: [
      "Manisan harus dimakan habis",
      "Sampah dibuang di tempatnya",
      "Tebu dimakan dulu",
    ],
  },
  {
    saying: "Tak kenal maka tak sayang",
    meaning: "Untuk menyukai, harus mengenal terlebih dulu",
    distractors: [
      "Sayang yang dekat saja",
      "Tidak kenal lebih aman",
      "Cinta itu mudah",
    ],
  },
  {
    saying: "Bagai mendapat durian runtuh",
    meaning: "Mendapat keberuntungan tak terduga",
    distractors: [
      "Durian jatuh berbahaya",
      "Buah durian wangi",
      "Hindari pohon durian",
    ],
  },
  {
    saying: "Pucuk dicinta ulam tiba",
    meaning: "Mendapat sesuatu yang sangat diharapkan",
    distractors: [
      "Pucuk daun bagus untuk lalapan",
      "Sayur datang setiap hari",
      "Berkebun itu sabar",
    ],
  },
  {
    saying: "Lebih baik mencegah daripada mengobati",
    meaning: "Hati-hati lebih baik daripada menyesal",
    distractors: [
      "Obat lebih ampuh dari pencegahan",
      "Tidak perlu hati-hati",
      "Sakit pasti sembuh",
    ],
  },
  {
    saying: "Berakit-rakit ke hulu",
    meaning: "Bersabar dalam kesulitan untuk hasil yang lebih baik",
    distractors: [
      "Berlayar harus rakit",
      "Hulu sungai berbahaya",
      "Naik rakit ramai-ramai",
    ],
  },
  {
    saying: "Air susu dibalas air tuba",
    meaning: "Kebaikan dibalas dengan kejahatan",
    distractors: [
      "Susu sapi lebih sehat",
      "Tuba beracun",
      "Balas budi itu wajib",
    ],
  },
  {
    saying: "Datang tak dijemput, pulang tak diantar",
    meaning: "Tidak diperhatikan oleh orang lain",
    distractors: [
      "Tamu jarang datang",
      "Sopan santun penting",
      "Antar jemput selalu",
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
  return picks.map((p, i) => {
    const opts = shuffle([p.meaning, ...p.distractors]);
    return {
      id: `pq-${i}`,
      hero: (
        <div className="bg-cream border-2 border-bark/15 rounded-2xl p-3 text-center">
          <div className="font-display text-xl text-cherry italic">"{p.saying}"</div>
        </div>
      ),
      prompt: <span>Apa makna peribahasa di atas?</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(p.meaning),
    };
  });
}

export function ProverbQuiz() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="proverb-quiz"
      title="Peribahasa"
      tutorial={<>Peribahasa adalah ungkapan yang punya makna tersembunyi. Tebak makna sebenarnya!</>}
      questions={questions}
    />
  );
}
