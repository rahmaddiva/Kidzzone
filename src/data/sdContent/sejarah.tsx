import type { AgeGroup } from "@/types";
import type { QuizQuestion } from "@/games/shared/QuizGame";

interface Hero {
  name: string;
  emoji: string;
  bio: string;
  achievements: string[];
  born: string;
  knownFor: string;
}

const HEROES: Hero[] = [
  {
    name: "Soekarno",
    emoji: "🎤",
    born: "Blitar, 1901",
    knownFor: "Memproklamasikan Kemerdekaan Indonesia",
    bio: "Presiden pertama RI, dikenal sebagai Bapak Proklamator.",
    achievements: ["Memproklamasikan Kemerdekaan Indonesia", "Merumuskan Pancasila", "Presiden Pertama RI"],
  },
  {
    name: "Mohammad Hatta",
    emoji: "📚",
    born: "Bukittinggi, 1902",
    knownFor: "Wakil Presiden Pertama RI dan Bapak Koperasi",
    bio: "Wakil Presiden pertama, juga Bapak Koperasi Indonesia.",
    achievements: ["Wakil Presiden Pertama RI", "Bapak Koperasi Indonesia", "Penandatangan Proklamasi"],
  },
  {
    name: "R.A. Kartini",
    emoji: "👩‍🏫",
    born: "Jepara, 1879",
    knownFor: "Pelopor emansipasi wanita Indonesia",
    bio: "Pelopor emansipasi & pendidikan untuk perempuan Indonesia.",
    achievements: ["Pelopor emansipasi wanita", "Penulis 'Habis Gelap Terbitlah Terang'", "Pendiri sekolah perempuan"],
  },
  {
    name: "Cut Nyak Dien",
    emoji: "⚔️",
    born: "Aceh, 1848",
    knownFor: "Pejuang wanita Aceh melawan penjajah Belanda",
    bio: "Pahlawan wanita dari Aceh yang gigih melawan Belanda.",
    achievements: ["Memimpin perlawanan di Aceh", "Pejuang wanita melawan Belanda", "Simbol keberanian wanita"],
  },
  {
    name: "Pangeran Diponegoro",
    emoji: "🐎",
    born: "Yogyakarta, 1785",
    knownFor: "Memimpin Perang Jawa melawan Belanda",
    bio: "Pemimpin Perang Jawa (1825-1830) melawan Belanda.",
    achievements: ["Memimpin Perang Jawa", "Pejuang melawan kolonial Belanda", "Pangeran dari Yogyakarta"],
  },
  {
    name: "Ki Hajar Dewantara",
    emoji: "🎓",
    born: "Yogyakarta, 1889",
    knownFor: "Bapak Pendidikan Nasional Indonesia",
    bio: "Bapak Pendidikan Nasional, pendiri Taman Siswa.",
    achievements: ["Bapak Pendidikan Nasional", "Pendiri Taman Siswa", "Slogan Tut Wuri Handayani"],
  },
  {
    name: "Jenderal Sudirman",
    emoji: "🪖",
    born: "Purbalingga, 1916",
    knownFor: "Panglima Besar TNI saat perang kemerdekaan",
    bio: "Panglima Besar TNI yang memimpin gerilya.",
    achievements: ["Panglima Besar TNI Pertama", "Pemimpin perang gerilya", "Simbol perjuangan kemerdekaan"],
  },
  {
    name: "Tjut Meutia",
    emoji: "🌸",
    born: "Aceh, 1870",
    knownFor: "Pejuang wanita dari Aceh",
    bio: "Pejuang wanita Aceh yang berjuang setelah suaminya gugur.",
    achievements: ["Pejuang wanita Aceh", "Pemimpin pasukan setelah suami gugur", "Pahlawan Nasional"],
  },
  {
    name: "I Gusti Ngurah Rai",
    emoji: "🗡️",
    born: "Bali, 1917",
    knownFor: "Pejuang dari Bali, gugur dalam Puputan Margarana",
    bio: "Pemimpin pertempuran Puputan Margarana di Bali.",
    achievements: ["Pemimpin Puputan Margarana", "Pejuang dari Bali", "Pahlawan Nasional"],
  },
  {
    name: "Sultan Hasanuddin",
    emoji: "👑",
    born: "Makassar, 1631",
    knownFor: "Sultan Gowa yang melawan VOC, dijuluki 'Ayam Jantan dari Timur'",
    bio: "Sultan Gowa yang dijuluki 'Ayam Jantan dari Timur'.",
    achievements: ["Sultan Gowa", "Melawan VOC", "Dijuluki Ayam Jantan dari Timur"],
  },
  // Tambahan
  {
    name: "Bung Tomo",
    emoji: "📢",
    born: "Surabaya, 1920",
    knownFor: "Tokoh pidato pembakar semangat 10 November di Surabaya",
    bio: "Tokoh perjuangan kemerdekaan dengan pidato membara.",
    achievements: ["Tokoh Pertempuran 10 November", "Pidato pembakar semangat", "Pejuang kemerdekaan"],
  },
  {
    name: "Tuanku Imam Bonjol",
    emoji: "🕌",
    born: "Sumatera Barat, 1772",
    knownFor: "Memimpin Perang Padri di Sumatera Barat",
    bio: "Ulama dan pemimpin Perang Padri (1803-1838).",
    achievements: ["Memimpin Perang Padri", "Ulama Minangkabau", "Pejuang dari Sumatera Barat"],
  },
  {
    name: "Pattimura",
    emoji: "⚔️",
    born: "Maluku, 1783",
    knownFor: "Pemimpin perlawanan rakyat Maluku terhadap Belanda",
    bio: "Kapitan dari Maluku yang memimpin perlawanan tahun 1817.",
    achievements: ["Pemimpin perlawanan Maluku", "Kapitan Patty", "Pahlawan dari Saparua"],
  },
  {
    name: "R. Dewi Sartika",
    emoji: "📖",
    born: "Bandung, 1884",
    knownFor: "Pelopor pendidikan wanita di Jawa Barat",
    bio: "Pendiri Sakola Istri (sekolah perempuan pertama).",
    achievements: ["Pelopor pendidikan wanita Sunda", "Pendiri Sakola Istri", "Pahlawan Nasional"],
  },
  {
    name: "K.H. Ahmad Dahlan",
    emoji: "📿",
    born: "Yogyakarta, 1868",
    knownFor: "Pendiri Muhammadiyah",
    bio: "Ulama pembaharu, pendiri organisasi Muhammadiyah.",
    achievements: ["Pendiri Muhammadiyah", "Tokoh pembaharuan Islam", "Pahlawan Nasional"],
  },
  {
    name: "K.H. Hasyim Asy'ari",
    emoji: "📿",
    born: "Jombang, 1875",
    knownFor: "Pendiri Nahdlatul Ulama (NU)",
    bio: "Ulama besar, pendiri organisasi NU.",
    achievements: ["Pendiri Nahdlatul Ulama", "Resolusi Jihad melawan Belanda", "Pahlawan Nasional"],
  },
  {
    name: "Wage Rudolf Supratman",
    emoji: "🎶",
    born: "Purworejo, 1903",
    knownFor: "Pencipta lagu Indonesia Raya",
    bio: "Komposer lagu kebangsaan Indonesia Raya.",
    achievements: ["Pencipta Indonesia Raya", "Komponis nasional", "Pahlawan Nasional"],
  },
  {
    name: "Sutan Sjahrir",
    emoji: "📝",
    born: "Padang Panjang, 1909",
    knownFor: "Perdana Menteri pertama Indonesia",
    bio: "Tokoh sosialis, Perdana Menteri pertama RI.",
    achievements: ["Perdana Menteri Pertama RI", "Tokoh diplomasi awal", "Pahlawan Nasional"],
  },
  {
    name: "Mohammad Yamin",
    emoji: "🖋️",
    born: "Sawahlunto, 1903",
    knownFor: "Penggagas Sumpah Pemuda dan dasar negara",
    bio: "Pengacara, sastrawan, dan tokoh perumus dasar negara.",
    achievements: ["Penggagas Sumpah Pemuda", "Tokoh perumus Pancasila", "Pahlawan Nasional"],
  },
  {
    name: "Teuku Umar",
    emoji: "🗡️",
    born: "Aceh, 1854",
    knownFor: "Pejuang Aceh yang berpura-pura tunduk pada Belanda",
    bio: "Suami Cut Nyak Dien, taktis melawan Belanda.",
    achievements: ["Pejuang Aceh", "Strategi gerilya cerdik", "Pahlawan Nasional"],
  },
];

interface Event {
  year: number;
  date?: string;
  title: string;
  desc: string;
  emoji: string;
}

const EVENTS: Event[] = [
  { year: 1908, date: "20 Mei 1908", title: "Berdirinya Budi Utomo", desc: "Organisasi modern pertama yang mempelopori kebangkitan nasional.", emoji: "🌱" },
  { year: 1928, date: "28 Oktober 1928", title: "Sumpah Pemuda", desc: "Ikrar pemuda Indonesia: satu tanah air, bangsa, dan bahasa.", emoji: "🤝" },
  { year: 1945, date: "17 Agustus 1945", title: "Proklamasi Kemerdekaan", desc: "Indonesia memproklamasikan kemerdekaan dari penjajahan.", emoji: "🇮🇩" },
  { year: 1945, date: "10 November 1945", title: "Pertempuran Surabaya", desc: "Pertempuran besar melawan tentara Sekutu, asal Hari Pahlawan.", emoji: "⚔️" },
  { year: 1949, date: "27 Desember 1949", title: "Pengakuan Kedaulatan", desc: "Belanda mengakui kedaulatan Republik Indonesia.", emoji: "📜" },
  { year: 1955, date: "1955", title: "Konferensi Asia-Afrika", desc: "Konferensi negara-negara Asia-Afrika di Bandung.", emoji: "🌏" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─────── Hero Quiz ───────

export function buildHeroQuestions(age: AgeGroup): QuizQuestion[] {
  const count = age === "sd-akhir" ? 8 : 6;
  const picks = shuffle(HEROES).slice(0, count);
  return picks.map((h, i) => {
    // Rotate question kind: knownFor, born
    const kind = i % 2;
    if (kind === 0) {
      const target = h.knownFor;
      const distractors = shuffle(HEROES.filter((x) => x.knownFor !== h.knownFor))
        .slice(0, 3)
        .map((x) => x.knownFor);
      const opts = shuffle([target, ...distractors]);
      return {
        id: `hq-${i}`,
        hero: (
          <div className="text-center">
            <div className="text-7xl">{h.emoji}</div>
            <div className="font-display text-2xl text-bark mt-1">{h.name}</div>
          </div>
        ),
        prompt: (
          <span>
            Apa yang terkenal dari <b>{h.name}</b>?
          </span>
        ),
        options: opts.map((o) => ({ label: o })),
        correctIndex: opts.indexOf(target),
        explanation: h.bio,
      };
    }
    const target = h.born;
    const distractors = shuffle(HEROES.filter((x) => x.born !== h.born))
      .slice(0, 3)
      .map((x) => x.born);
    const opts = shuffle([target, ...distractors]);
    return {
      id: `hq-${i}`,
      hero: (
        <div className="text-center">
          <div className="text-7xl">{h.emoji}</div>
          <div className="font-display text-2xl text-bark mt-1">{h.name}</div>
        </div>
      ),
      prompt: (
        <span>
          Di mana <b>{h.name}</b> lahir?
        </span>
      ),
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(target),
      explanation: h.bio,
    };
  });
}

// ─────── Timeline (urutkan peristiwa) ───────

export interface TimelineRound {
  events: Event[];
  correctOrder: string[]; // urut by year ascending
}

export function buildTimelineRounds(age: AgeGroup): TimelineRound[] {
  const ROUND_COUNT = age === "sd-akhir" ? 4 : 3;
  const PER_ROUND = age === "sd-akhir" ? 5 : 4;
  const rounds: TimelineRound[] = [];
  for (let i = 0; i < ROUND_COUNT; i++) {
    const picks = shuffle(EVENTS).slice(0, PER_ROUND);
    const sorted = [...picks].sort((a, b) => {
      if (a.year !== b.year) return a.year - b.year;
      // within same year, order by date string
      const da = a.date ?? "";
      const db = b.date ?? "";
      return da.localeCompare(db);
    });
    rounds.push({
      events: picks,
      correctOrder: sorted.map((e) => e.title),
    });
  }
  return rounds;
}
