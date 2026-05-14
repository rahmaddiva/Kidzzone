export interface StoryNode {
  id: string;
  text: string;
  emoji?: string;
  /** Pilihan jalur cerita */
  choices?: { label: string; next: string; emoji?: string }[];
  /** Akhir cerita: dampak moral & poin */
  ending?: {
    title: string;
    summary: string;
    score: number; // 0-300
    isGood: boolean;
  };
}

export interface Story {
  title: string;
  intro: string;
  emoji: string;
  start: string;
  nodes: Record<string, StoryNode>;
}

export const STORIES: Story[] = [
  // ─── Story 1 ───
  {
    title: "Pulang Sekolah",
    intro: "Hari ini kamu pulang sekolah dan menemukan sebuah dompet di trotoar. Apa yang akan kamu lakukan?",
    emoji: "👛",
    start: "wallet-found",
    nodes: {
      "wallet-found": {
        id: "wallet-found",
        text: "Ada sebuah dompet hitam tergeletak di trotoar. Tidak ada orang di sekitar.",
        emoji: "👛",
        choices: [
          { label: "Membawa pulang dan menyimpannya", next: "keep" },
          { label: "Membuka untuk lihat identitas pemiliknya", next: "check" },
          { label: "Diabaikan saja, bukan urusan kita", next: "ignore" },
        ],
      },
      keep: {
        id: "keep",
        text: "Kamu memasukkan dompet ke tas dan pulang. Di rumah, kamu memikirkannya semalaman dan merasa tidak nyaman. Itu bukan milikmu.",
        emoji: "😟",
        choices: [
          { label: "Kembalikan ke kantor polisi keesokan harinya", next: "police" },
          { label: "Tetap simpan", next: "wrong-keep" },
        ],
      },
      check: {
        id: "check",
        text: "Kamu temukan KTP bernama Pak Joko, alamat dekat sekolahmu. Dompetnya berisi uang dan kartu penting.",
        emoji: "🔍",
        choices: [
          { label: "Antarkan ke alamat di KTP", next: "deliver" },
          { label: "Bawa ke kantor polisi terdekat", next: "police" },
          { label: "Tunggu di lokasi siapa tahu pemiliknya kembali", next: "wait" },
        ],
      },
      ignore: {
        id: "ignore",
        text: "Kamu lewat begitu saja. Esoknya kamu dengar berita bahwa seseorang kehilangan uang penting. Kamu menyesal tidak membantu.",
        emoji: "😔",
        ending: {
          title: "Kesempatan Hilang",
          summary: "Mengabaikan masalah orang lain bukan pilihan terbaik. Kebaikan kecil bisa berarti besar bagi orang yang membutuhkan.",
          score: 100,
          isGood: false,
        },
      },
      "wrong-keep": {
        id: "wrong-keep",
        text: "Kamu tetap menyimpannya. Hatimu gelisah berhari-hari. Pemiliknya pasti bingung mencari dompetnya.",
        emoji: "😢",
        ending: {
          title: "Hati Tidak Tenang",
          summary: "Mengambil yang bukan hak kita akan membuat hati gelisah. Kejujuran membawa ketenangan.",
          score: 50,
          isGood: false,
        },
      },
      police: {
        id: "police",
        text: "Kamu antar ke kantor polisi. Petugas berterima kasih dan mencatat informasimu. Beberapa hari kemudian, Pak Joko menelepon untuk berterima kasih.",
        emoji: "🚓",
        ending: {
          title: "Anak Jujur",
          summary: "Kejujuran adalah harta yang paling berharga. Kamu telah membantu orang lain dengan tindakan kecilmu.",
          score: 300,
          isGood: true,
        },
      },
      deliver: {
        id: "deliver",
        text: "Kamu pergi ke alamat Pak Joko ditemani ayahmu. Pak Joko sangat berterima kasih dan memberikan hadiah kecil.",
        emoji: "🏠",
        ending: {
          title: "Pahlawan Kecil",
          summary: "Kebaikanmu mengembalikan kebahagiaan bagi orang lain. Tetaplah jujur dan suka menolong!",
          score: 300,
          isGood: true,
        },
      },
      wait: {
        id: "wait",
        text: "Kamu menunggu cukup lama, tetapi pemiliknya tidak datang. Hari sudah sore.",
        emoji: "⏰",
        choices: [
          { label: "Bawa ke kantor polisi", next: "police" },
          { label: "Pulang dan simpan di rumah", next: "keep" },
        ],
      },
    },
  },

  // ─── Story 2 ───
  {
    title: "Tugas Kelompok",
    intro: "Besok ada tugas kelompok yang harus dikumpulkan. Kamu satu kelompok dengan Ali, Budi, dan Sari. Apa yang akan kamu lakukan?",
    emoji: "📚",
    start: "group-start",
    nodes: {
      "group-start": {
        id: "group-start",
        text: "Pak guru membagi kelompok. Kamu bersama Ali, Budi, dan Sari. Tugasnya adalah membuat poster.",
        emoji: "👥",
        choices: [
          { label: "Ajak teman-teman bertemu untuk bagi tugas", next: "meet" },
          { label: "Kerjakan sendiri saja, lebih cepat", next: "alone" },
          { label: "Tunggu sampai hari pengumpulan", next: "delay" },
        ],
      },
      meet: {
        id: "meet",
        text: "Kalian berkumpul di rumah Sari. Setiap orang dapat tugas: Ali bagian gambar, Budi tulisan, Sari menempel, kamu memimpin presentasi.",
        emoji: "🤝",
        choices: [
          { label: "Bantu juga teman yang lambat menyelesaikan bagiannya", next: "help" },
          { label: "Hanya kerjakan bagianmu, biar adil", next: "fair" },
        ],
      },
      alone: {
        id: "alone",
        text: "Kamu kerjakan sendirian sampai larut malam. Hasilnya bagus, tapi teman-temanmu kecewa karena tidak dilibatkan.",
        emoji: "😪",
        ending: {
          title: "Lelah Sendiri",
          summary: "Kerja kelompok mengajarkan kerjasama. Mengerjakan sendiri membuatmu lelah dan teman tidak belajar berbagi tugas.",
          score: 100,
          isGood: false,
        },
      },
      delay: {
        id: "delay",
        text: "Hari pengumpulan tiba. Kalian belum punya apa-apa. Pak guru kecewa dan kelompok kalian dapat nilai paling rendah.",
        emoji: "😨",
        ending: {
          title: "Terlambat Sudah",
          summary: "Menunda pekerjaan membuat semua orang kesulitan. Mulailah lebih awal agar hasilnya lebih baik.",
          score: 0,
          isGood: false,
        },
      },
      help: {
        id: "help",
        text: "Kamu membantu Budi yang kesulitan menulis. Hasil akhir poster kalian rapi dan kompak. Pak guru memuji kekompakan kalian.",
        emoji: "🌟",
        ending: {
          title: "Tim Hebat",
          summary: "Saling membantu membuat tim makin kuat. Kebersamaan itu indah!",
          score: 300,
          isGood: true,
        },
      },
      fair: {
        id: "fair",
        text: "Kalian semua selesaikan bagian masing-masing. Hasilnya cukup baik, tapi terasa terpisah-pisah.",
        emoji: "🙂",
        ending: {
          title: "Cukup Baik",
          summary: "Membagi tugas itu adil, tapi saling membantu akan membuat hasil lebih kompak. Coba lagi lain kali!",
          score: 200,
          isGood: true,
        },
      },
    },
  },

  // ─── Story 3 ───
  {
    title: "Teman Baru di Sekolah",
    intro: "Ada anak baru pindah ke kelasmu. Dia terlihat sedih dan duduk sendirian di sudut.",
    emoji: "🎒",
    start: "newkid",
    nodes: {
      newkid: {
        id: "newkid",
        text: "Reza, anak baru, duduk sendirian saat istirahat. Wajahnya muram.",
        emoji: "😔",
        choices: [
          { label: "Ajak Reza makan bersama", next: "invite" },
          { label: "Biarkan saja, dia mungkin pemalu", next: "leave" },
          { label: "Tanyakan dulu kenapa dia sedih", next: "ask" },
        ],
      },
      invite: {
        id: "invite",
        text: "Reza tersenyum dan ikut makan bersama kalian. Dia bercerita pindah dari kota lain dan rindu teman-teman lamanya.",
        emoji: "🍱",
        choices: [
          { label: "Kenalkan Reza ke teman-temanmu", next: "introduce" },
          { label: "Ajak main bersama besok", next: "play-tomorrow" },
        ],
      },
      leave: {
        id: "leave",
        text: "Reza tetap sendirian seharian. Pulang sekolah dia menangis di kamarnya. Orangtuanya khawatir.",
        emoji: "💔",
        ending: {
          title: "Kesempatan Terlewat",
          summary: "Setiap orang butuh teman. Sapaan kecilmu bisa membuat hari seseorang berubah lebih baik.",
          score: 50,
          isGood: false,
        },
      },
      ask: {
        id: "ask",
        text: "Reza bercerita dia rindu rumah lamanya. Kamu mendengarkan dengan sabar.",
        emoji: "👂",
        choices: [
          { label: "Tawarkan jadi teman dekatnya", next: "offer-friend" },
          { label: "Sampaikan ke wali kelas", next: "tell-teacher" },
        ],
      },
      introduce: {
        id: "introduce",
        text: "Reza berkenalan dengan teman-temanmu. Mereka semua ramah. Reza tersenyum lebar dan tertawa lagi.",
        emoji: "🌈",
        ending: {
          title: "Sahabat Sejati",
          summary: "Empati dan kebaikan menciptakan persahabatan yang indah. Reza punya teman baru, dan kamu jadi pahlawan kecilnya!",
          score: 300,
          isGood: true,
        },
      },
      "play-tomorrow": {
        id: "play-tomorrow",
        text: "Esoknya Reza datang lebih ceria. Kalian bermain di lapangan dan tertawa bersama.",
        emoji: "⚽",
        ending: {
          title: "Awal yang Baik",
          summary: "Konsistensi dalam berteman itu penting. Kamu telah membantu Reza merasa diterima.",
          score: 250,
          isGood: true,
        },
      },
      "offer-friend": {
        id: "offer-friend",
        text: "Reza berterima kasih. Kalian jadi teman dekat. Reza mulai aktif dan ceria di kelas.",
        emoji: "🤗",
        ending: {
          title: "Pendengar yang Baik",
          summary: "Mendengarkan dengan tulus adalah hadiah terbesar. Kamu telah memberi Reza kekuatan.",
          score: 300,
          isGood: true,
        },
      },
      "tell-teacher": {
        id: "tell-teacher",
        text: "Wali kelas berbicara kepada Reza dan kelas. Semua anak jadi lebih ramah ke Reza.",
        emoji: "👩‍🏫",
        ending: {
          title: "Solusi Bersama",
          summary: "Meminta bantuan orang dewasa adalah keputusan bijak. Bersama, masalah lebih mudah diselesaikan.",
          score: 250,
          isGood: true,
        },
      },
    },
  },
];
