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

// ─────── Word Builder (drag/letter input) ───────

interface WordPair {
  word: string;
  emoji: string;
  hint: string;
}

const WORDS_AWAL: WordPair[] = [
  { word: "rumah", emoji: "🏠", hint: "Tempat tinggal" },
  { word: "sekolah", emoji: "🏫", hint: "Tempat belajar" },
  { word: "buku", emoji: "📚", hint: "Tempat menulis & membaca" },
  { word: "kucing", emoji: "🐱", hint: "Hewan peliharaan, suka mengeong" },
  { word: "pohon", emoji: "🌳", hint: "Tumbuh tinggi di hutan" },
  { word: "mobil", emoji: "🚗", hint: "Kendaraan roda empat" },
  { word: "gajah", emoji: "🐘", hint: "Hewan besar berbelalai" },
  { word: "bunga", emoji: "🌼", hint: "Berwarna-warni di taman" },
  { word: "ikan", emoji: "🐟", hint: "Berenang di air" },
  { word: "apel", emoji: "🍎", hint: "Buah berwarna merah, renyah" },
  { word: "pisang", emoji: "🍌", hint: "Buah panjang berwarna kuning" },
  { word: "mata", emoji: "👁️", hint: "Untuk melihat" },
  { word: "topi", emoji: "🎩", hint: "Dipakai di kepala" },
  { word: "hujan", emoji: "🌧️", hint: "Air jatuh dari langit" },
  { word: "kursi", emoji: "🪑", hint: "Tempat duduk" },
  { word: "balon", emoji: "🎈", hint: "Berisi udara, bisa terbang" },
  { word: "pensil", emoji: "✏️", hint: "Untuk menulis & menggambar" },
  { word: "anjing", emoji: "🐶", hint: "Hewan peliharaan, menggonggong" },
];

const WORDS_AKHIR: WordPair[] = [
  { word: "sepeda", emoji: "🚲", hint: "Kendaraan dengan dua roda dan pedal" },
  { word: "matahari", emoji: "☀️", hint: "Bintang di tata surya kita" },
  { word: "perpustakaan", emoji: "📚", hint: "Tempat banyak buku" },
  { word: "komputer", emoji: "💻", hint: "Alat elektronik untuk berhitung & menulis" },
  { word: "harimau", emoji: "🐅", hint: "Kucing besar belang oranye" },
  { word: "pelangi", emoji: "🌈", hint: "Warna-warni di langit setelah hujan" },
  { word: "kupu-kupu", emoji: "🦋", hint: "Serangga bersayap indah" },
  { word: "gunung", emoji: "🏔️", hint: "Tinggi menjulang dari tanah" },
  { word: "pesawat", emoji: "✈️", hint: "Kendaraan terbang di udara" },
  { word: "stetoskop", emoji: "🩺", hint: "Alat dokter untuk mendengar detak jantung" },
  { word: "astronot", emoji: "🧑‍🚀", hint: "Penjelajah luar angkasa" },
  { word: "elektronik", emoji: "🔌", hint: "Alat yang menggunakan listrik" },
  { word: "demokrasi", emoji: "🗳️", hint: "Sistem pemerintahan dengan pemilihan rakyat" },
  { word: "indonesia", emoji: "🇮🇩", hint: "Nama negara kita" },
  { word: "vulkanik", emoji: "🌋", hint: "Berasal dari gunung berapi" },
  { word: "ensiklopedia", emoji: "📖", hint: "Buku tebal berisi banyak pengetahuan" },
];

export function buildWordBuilderQuestions(age: AgeGroup): InputQuestion[] {
  const pool = age === "sd-akhir" ? WORDS_AKHIR : WORDS_AWAL;
  const picks = shuffle(pool).slice(0, 6);
  return picks.map((p) => {
    // Generate keys: huruf-huruf jawaban + 2-3 distractor
    const allChars = new Set("abcdefghijklmnopqrstuvwxyz".split(""));
    const targetChars = p.word.toLowerCase().replace(/-/g, "").split("");
    const distractors: string[] = [];
    while (distractors.length < 3) {
      const arr = Array.from(allChars);
      const c = arr[Math.floor(Math.random() * arr.length)];
      if (!targetChars.includes(c) && !distractors.includes(c)) {
        distractors.push(c);
      }
    }
    const keys = shuffle([...targetChars, ...distractors]);
    return {
      id: `wb-${p.word}`,
      hero: (
        <div className="text-7xl text-center">{p.emoji}</div>
      ),
      prompt: <span className="text-stone-600 text-lg">{p.hint}</span>,
      answer: p.word.replace(/-/g, ""),
      mode: "letters",
      keys,
      hint: `${p.word.length} huruf, dimulai dengan ${p.word[0].toUpperCase()}`,
    } satisfies InputQuestion;
  });
}

// ─────── Read & Answer ───────

interface Passage {
  title: string;
  text: string;
  questions: { q: string; correct: string; choices: string[] }[];
}

const PASSAGES_AWAL: Passage[] = [
  {
    title: "Sapi Beni",
    text: "Beni adalah seekor sapi yang tinggal di peternakan. Setiap pagi, Beni makan rumput yang segar. Beni juga suka minum air banyak-banyak. Sapi seperti Beni dapat menghasilkan susu untuk diminum manusia.",
    questions: [
      {
        q: "Apa makanan utama Beni?",
        correct: "Rumput",
        choices: ["Rumput", "Daging", "Ikan", "Buah"],
      },
      {
        q: "Apa yang dihasilkan sapi seperti Beni?",
        correct: "Susu",
        choices: ["Madu", "Susu", "Telur", "Wol"],
      },
    ],
  },
  {
    title: "Pelangi",
    text: "Pelangi muncul setelah hujan turun. Pelangi memiliki tujuh warna yang indah. Warnanya adalah merah, jingga, kuning, hijau, biru, nila, dan ungu. Pelangi terbentuk karena cahaya matahari melewati tetesan air di udara.",
    questions: [
      {
        q: "Berapa jumlah warna pelangi?",
        correct: "7",
        choices: ["5", "6", "7", "8"],
      },
      {
        q: "Pelangi muncul setelah apa?",
        correct: "Hujan",
        choices: ["Hujan", "Salju", "Badai petir", "Banjir"],
      },
    ],
  },
  {
    title: "Pasar Pagi",
    text: "Setiap hari Minggu, Ibu pergi ke pasar pagi. Di pasar, ibu membeli sayur, buah, dan ikan. Pasar pagi dimulai dari pukul 5 pagi sampai pukul 9 pagi. Di pasar suaranya ramai dengan tawar-menawar.",
    questions: [
      {
        q: "Kapan pasar pagi tutup?",
        correct: "Pukul 9 pagi",
        choices: ["Pukul 5 pagi", "Pukul 7 pagi", "Pukul 9 pagi", "Pukul 12 siang"],
      },
      {
        q: "Apa yang dibeli ibu?",
        correct: "Sayur, buah, dan ikan",
        choices: [
          "Hanya buah",
          "Sayur, buah, dan ikan",
          "Daging dan susu",
          "Roti dan kue",
        ],
      },
    ],
  },
  {
    title: "Bermain Layang-layang",
    text: "Doni dan teman-temannya suka bermain layang-layang di lapangan. Mereka bermain saat angin bertiup kencang. Doni memegang benang erat agar layang-layangnya tidak lepas. Layang-layang Doni berwarna merah dan kuning.",
    questions: [
      {
        q: "Kapan Doni bermain layang-layang?",
        correct: "Saat angin kencang",
        choices: ["Saat hujan", "Saat angin kencang", "Malam hari", "Saat banjir"],
      },
      {
        q: "Apa warna layang-layang Doni?",
        correct: "Merah dan kuning",
        choices: ["Biru", "Hijau dan ungu", "Merah dan kuning", "Putih"],
      },
    ],
  },
  {
    title: "Si Kupu-kupu",
    text: "Kupu-kupu adalah serangga yang cantik. Sebelum menjadi kupu-kupu, ia adalah ulat yang merangkak di daun. Lalu ulat berubah jadi kepompong, dan akhirnya menjadi kupu-kupu yang bisa terbang. Kupu-kupu suka mengisap sari bunga.",
    questions: [
      {
        q: "Sebelum jadi kupu-kupu, apa wujudnya?",
        correct: "Ulat",
        choices: ["Cacing", "Ulat", "Kepompong saja", "Lebah"],
      },
      {
        q: "Apa makanan kupu-kupu?",
        correct: "Sari bunga",
        choices: ["Daun", "Sari bunga", "Buah", "Ikan"],
      },
    ],
  },
  {
    title: "Gigi Sehat",
    text: "Untuk memiliki gigi yang sehat, kita harus rajin menggosok gigi. Gosok gigi dilakukan dua kali sehari, yaitu pagi setelah sarapan dan malam sebelum tidur. Hindari makan permen terlalu banyak agar gigi tidak berlubang.",
    questions: [
      {
        q: "Berapa kali sehari kita harus menggosok gigi?",
        correct: "Dua kali",
        choices: ["Sekali", "Dua kali", "Tiga kali", "Empat kali"],
      },
      {
        q: "Apa yang membuat gigi berlubang?",
        correct: "Permen terlalu banyak",
        choices: ["Sayur", "Susu", "Permen terlalu banyak", "Air putih"],
      },
    ],
  },
];

const PASSAGES_AKHIR: Passage[] = [
  {
    title: "Hutan Hujan Tropis",
    text: "Hutan hujan tropis adalah hutan yang sangat lebat dan hijau sepanjang tahun. Di Indonesia, hutan ini dapat ditemukan di Kalimantan, Sumatra, dan Papua. Hutan hujan rumah bagi banyak hewan langka seperti orangutan, harimau Sumatra, dan burung cenderawasih. Sayangnya, banyak hutan ini ditebang untuk perkebunan, sehingga hewan-hewan kehilangan rumah.",
    questions: [
      {
        q: "Di mana hutan hujan tropis Indonesia dapat ditemukan?",
        correct: "Kalimantan, Sumatra, dan Papua",
        choices: [
          "Jawa dan Bali",
          "Kalimantan, Sumatra, dan Papua",
          "Sulawesi saja",
          "Maluku dan NTT",
        ],
      },
      {
        q: "Apa yang menyebabkan hewan kehilangan rumah?",
        correct: "Hutan ditebang untuk perkebunan",
        choices: [
          "Hewan pindah sendiri",
          "Hujan terlalu lebat",
          "Hutan ditebang untuk perkebunan",
          "Hewan saling bertengkar",
        ],
      },
      {
        q: "Manakah hewan yang TIDAK disebut dalam paragraf?",
        correct: "Gajah",
        choices: [
          "Orangutan",
          "Harimau Sumatra",
          "Burung cenderawasih",
          "Gajah",
        ],
      },
    ],
  },
  {
    title: "Bermain Sepeda",
    text: "Bermain sepeda adalah olahraga yang menyenangkan dan menyehatkan. Saat bersepeda, otot kaki menjadi kuat dan jantung menjadi sehat. Namun, kita harus berhati-hati. Selalu pakai helm untuk melindungi kepala. Pilih jalur yang aman, jauh dari kendaraan besar. Jangan bersepeda saat hujan deras karena licin.",
    questions: [
      {
        q: "Apa manfaat bersepeda untuk tubuh?",
        correct: "Otot kaki kuat dan jantung sehat",
        choices: [
          "Otot tangan kuat",
          "Otot kaki kuat dan jantung sehat",
          "Mata menjadi tajam",
          "Tinggi badan bertambah cepat",
        ],
      },
      {
        q: "Mengapa harus memakai helm?",
        correct: "Untuk melindungi kepala",
        choices: [
          "Agar terlihat keren",
          "Untuk melindungi kepala",
          "Supaya tidak kepanasan",
          "Wajib bagi semua orang",
        ],
      },
      {
        q: "Kapan sebaiknya tidak bersepeda?",
        correct: "Saat hujan deras",
        choices: [
          "Saat pagi hari",
          "Saat hujan deras",
          "Saat sendirian",
          "Saat ada teman",
        ],
      },
    ],
  },
  {
    title: "Sumpah Pemuda",
    text: "Sumpah Pemuda adalah ikrar penting dalam sejarah Indonesia, yang dideklarasikan pada 28 Oktober 1928. Para pemuda dari berbagai daerah berkumpul di Jakarta dan bersumpah memiliki satu tanah air, satu bangsa, dan satu bahasa, yaitu Indonesia. Peristiwa ini memperkuat semangat persatuan untuk meraih kemerdekaan dari penjajah.",
    questions: [
      {
        q: "Kapan Sumpah Pemuda dideklarasikan?",
        correct: "28 Oktober 1928",
        choices: [
          "17 Agustus 1945",
          "28 Oktober 1928",
          "1 Juni 1945",
          "10 November 1945",
        ],
      },
      {
        q: "Apa isi Sumpah Pemuda?",
        correct: "Satu tanah air, bangsa, dan bahasa",
        choices: [
          "Satu agama dan satu adat",
          "Satu tanah air, bangsa, dan bahasa",
          "Satu pemerintahan dan satu raja",
          "Satu pasukan dan satu senjata",
        ],
      },
      {
        q: "Apa tujuan utama Sumpah Pemuda?",
        correct: "Memperkuat persatuan untuk kemerdekaan",
        choices: [
          "Mengakhiri perang antarsuku",
          "Memperkuat persatuan untuk kemerdekaan",
          "Mengubah nama Jakarta",
          "Membuat bahasa daerah baru",
        ],
      },
    ],
  },
  {
    title: "Energi Surya",
    text: "Energi surya adalah energi yang berasal dari matahari. Energi ini dapat diubah menjadi listrik menggunakan panel surya. Berbeda dengan minyak bumi atau batu bara yang akan habis, energi surya termasuk energi terbarukan karena matahari selalu bersinar setiap hari. Banyak rumah dan kantor mulai memasang panel surya untuk menghemat biaya listrik dan ramah lingkungan.",
    questions: [
      {
        q: "Dari mana asal energi surya?",
        correct: "Matahari",
        choices: ["Air", "Angin", "Matahari", "Bumi"],
      },
      {
        q: "Apa alat yang mengubah energi surya menjadi listrik?",
        correct: "Panel surya",
        choices: [
          "Kincir angin",
          "Generator",
          "Panel surya",
          "Turbin air",
        ],
      },
      {
        q: "Mengapa energi surya disebut terbarukan?",
        correct: "Karena matahari selalu bersinar",
        choices: [
          "Karena gratis",
          "Karena bisa disimpan",
          "Karena matahari selalu bersinar",
          "Karena tidak panas",
        ],
      },
    ],
  },
  {
    title: "Si Pintar Lumba-lumba",
    text: "Lumba-lumba adalah mamalia laut yang sangat cerdas. Mereka berkomunikasi menggunakan suara dan dapat mengenali diri sendiri di cermin. Lumba-lumba hidup berkelompok yang disebut pod. Anggota pod saling melindungi dan membantu mencari makan. Sayangnya, banyak lumba-lumba terancam karena polusi laut dan perangkap jaring nelayan.",
    questions: [
      {
        q: "Apa kelompok lumba-lumba disebut?",
        correct: "Pod",
        choices: ["Pack", "Pod", "Herd", "Flock"],
      },
      {
        q: "Mengapa lumba-lumba disebut cerdas?",
        correct: "Bisa mengenali diri di cermin & berkomunikasi",
        choices: [
          "Bisa terbang tinggi",
          "Bisa hidup di darat",
          "Bisa mengenali diri di cermin & berkomunikasi",
          "Bisa berbicara seperti manusia",
        ],
      },
      {
        q: "Apa yang mengancam lumba-lumba?",
        correct: "Polusi laut dan jaring nelayan",
        choices: [
          "Hewan darat",
          "Cuaca panas",
          "Polusi laut dan jaring nelayan",
          "Air tawar",
        ],
      },
    ],
  },
  {
    title: "Gunung Berapi",
    text: "Indonesia memiliki banyak gunung berapi karena terletak di Cincin Api Pasifik. Gunung berapi terbentuk ketika magma di dalam bumi naik ke permukaan. Saat meletus, gunung berapi mengeluarkan lava panas, abu vulkanik, dan gas. Meski berbahaya, abu vulkanik membuat tanah di sekitar gunung sangat subur, cocok untuk pertanian.",
    questions: [
      {
        q: "Mengapa Indonesia banyak gunung berapi?",
        correct: "Terletak di Cincin Api Pasifik",
        choices: [
          "Iklim tropis",
          "Banyak hutan",
          "Terletak di Cincin Api Pasifik",
          "Banyak laut",
        ],
      },
      {
        q: "Apa manfaat letusan gunung berapi?",
        correct: "Tanah jadi subur",
        choices: [
          "Banjir berkurang",
          "Tanah jadi subur",
          "Hujan lebih sering",
          "Udara segar",
        ],
      },
      {
        q: "Apa yang dikeluarkan gunung berapi saat meletus?",
        correct: "Lava, abu, dan gas",
        choices: [
          "Air dan es",
          "Lava, abu, dan gas",
          "Pasir dan batu mulia",
          "Tanah dan rumput",
        ],
      },
    ],
  },
];

export function buildReadAndAnswerQuestions(age: AgeGroup): QuizQuestion[] {
  const pool = age === "sd-akhir" ? PASSAGES_AKHIR : PASSAGES_AWAL;
  const passage = pool[Math.floor(Math.random() * pool.length)];

  return passage.questions.map((q, i) => {
    const opts = shuffle(q.choices);
    return {
      id: `ra-${passage.title}-${i}`,
      hero: (
        <div className="bg-cream border-2 border-bark/15 rounded-2xl p-3 text-stone-700 font-semibold text-base leading-relaxed">
          <div className="font-display text-bark text-xl mb-1">{passage.title}</div>
          {passage.text}
        </div>
      ),
      prompt: q.q,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(q.correct),
    };
  });
}
