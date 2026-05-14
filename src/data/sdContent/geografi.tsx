import type { AgeGroup } from "@/types";
import type { QuizQuestion } from "@/games/shared/QuizGame";

interface Province {
  name: string;
  capital: string;
  emoji: string;
  region: "Sumatera" | "Jawa" | "Kalimantan" | "Sulawesi" | "Bali-Nusa" | "Maluku-Papua";
  traditional: {
    house: string;
    food: string;
    dance: string;
  };
}

const PROVINCES: Province[] = [
  // Sumatera
  {
    name: "Aceh",
    capital: "Banda Aceh",
    emoji: "🕌",
    region: "Sumatera",
    traditional: { house: "Krong Bade", food: "Mie Aceh", dance: "Tari Saman" },
  },
  {
    name: "Sumatera Utara",
    capital: "Medan",
    emoji: "🌋",
    region: "Sumatera",
    traditional: { house: "Bolon", food: "Bika Ambon", dance: "Tari Tor-Tor" },
  },
  {
    name: "Sumatera Barat",
    capital: "Padang",
    emoji: "🍛",
    region: "Sumatera",
    traditional: { house: "Gadang", food: "Rendang", dance: "Tari Piring" },
  },
  {
    name: "Riau",
    capital: "Pekanbaru",
    emoji: "🛢️",
    region: "Sumatera",
    traditional: { house: "Selaso Jatuh Kembar", food: "Gulai Ikan Patin", dance: "Tari Zapin" },
  },
  {
    name: "Sumatera Selatan",
    capital: "Palembang",
    emoji: "🐊",
    region: "Sumatera",
    traditional: { house: "Limas", food: "Pempek", dance: "Tari Gending Sriwijaya" },
  },
  {
    name: "Lampung",
    capital: "Bandar Lampung",
    emoji: "🐘",
    region: "Sumatera",
    traditional: { house: "Nuwo Sesat", food: "Seruit", dance: "Tari Sigeh Penguten" },
  },

  // Jawa
  {
    name: "DKI Jakarta",
    capital: "Jakarta",
    emoji: "🏙️",
    region: "Jawa",
    traditional: { house: "Kebaya", food: "Kerak Telor", dance: "Tari Yapong" },
  },
  {
    name: "Jawa Barat",
    capital: "Bandung",
    emoji: "🌋",
    region: "Jawa",
    traditional: { house: "Kasepuhan", food: "Karedok", dance: "Tari Jaipong" },
  },
  {
    name: "Jawa Tengah",
    capital: "Semarang",
    emoji: "🏯",
    region: "Jawa",
    traditional: { house: "Joglo", food: "Lumpia", dance: "Tari Bambangan Cakil" },
  },
  {
    name: "DI Yogyakarta",
    capital: "Yogyakarta",
    emoji: "🎭",
    region: "Jawa",
    traditional: { house: "Joglo", food: "Gudeg", dance: "Tari Serimpi" },
  },
  {
    name: "Jawa Timur",
    capital: "Surabaya",
    emoji: "🦈",
    region: "Jawa",
    traditional: { house: "Joglo Situbondo", food: "Rujak Cingur", dance: "Tari Reog" },
  },
  {
    name: "Banten",
    capital: "Serang",
    emoji: "🏛️",
    region: "Jawa",
    traditional: { house: "Sulah Nyanda", food: "Sate Bandeng", dance: "Tari Cokek" },
  },

  // Kalimantan
  {
    name: "Kalimantan Barat",
    capital: "Pontianak",
    emoji: "🌳",
    region: "Kalimantan",
    traditional: { house: "Panjang", food: "Bubur Pedas", dance: "Tari Monong" },
  },
  {
    name: "Kalimantan Tengah",
    capital: "Palangka Raya",
    emoji: "🦧",
    region: "Kalimantan",
    traditional: { house: "Betang", food: "Juhu Singkah", dance: "Tari Manasai" },
  },
  {
    name: "Kalimantan Selatan",
    capital: "Banjarmasin",
    emoji: "🛶",
    region: "Kalimantan",
    traditional: { house: "Bubungan Tinggi", food: "Soto Banjar", dance: "Tari Baksa Kembang" },
  },
  {
    name: "Kalimantan Timur",
    capital: "Samarinda",
    emoji: "🪵",
    region: "Kalimantan",
    traditional: { house: "Lamin", food: "Nasi Bekepor", dance: "Tari Hudoq" },
  },

  // Sulawesi
  {
    name: "Sulawesi Utara",
    capital: "Manado",
    emoji: "🌶️",
    region: "Sulawesi",
    traditional: { house: "Pewaris", food: "Tinutuan", dance: "Tari Maengket" },
  },
  {
    name: "Sulawesi Tengah",
    capital: "Palu",
    emoji: "⛰️",
    region: "Sulawesi",
    traditional: { house: "Tambi", food: "Kaledo", dance: "Tari Dero" },
  },
  {
    name: "Sulawesi Selatan",
    capital: "Makassar",
    emoji: "⛵",
    region: "Sulawesi",
    traditional: { house: "Tongkonan", food: "Coto Makassar", dance: "Tari Pakarena" },
  },
  {
    name: "Gorontalo",
    capital: "Gorontalo",
    emoji: "🌾",
    region: "Sulawesi",
    traditional: { house: "Dulohupa", food: "Binte Biluhuta", dance: "Tari Saronde" },
  },

  // Bali & Nusa Tenggara
  {
    name: "Bali",
    capital: "Denpasar",
    emoji: "🏝️",
    region: "Bali-Nusa",
    traditional: { house: "Gapura Candi Bentar", food: "Ayam Betutu", dance: "Tari Kecak" },
  },
  {
    name: "NTB",
    capital: "Mataram",
    emoji: "🌺",
    region: "Bali-Nusa",
    traditional: { house: "Dalam Loka", food: "Ayam Taliwang", dance: "Tari Mpaa Lenggogo" },
  },
  {
    name: "NTT",
    capital: "Kupang",
    emoji: "🦎",
    region: "Bali-Nusa",
    traditional: { house: "Musalaki", food: "Catemak Jagung", dance: "Tari Caci" },
  },

  // Maluku & Papua
  {
    name: "Maluku",
    capital: "Ambon",
    emoji: "🐚",
    region: "Maluku-Papua",
    traditional: { house: "Baileo", food: "Papeda", dance: "Tari Lenso" },
  },
  {
    name: "Papua",
    capital: "Jayapura",
    emoji: "🦜",
    region: "Maluku-Papua",
    traditional: { house: "Honai", food: "Papeda", dance: "Tari Yospan" },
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

// ─────── Province → Capital ───────

export function buildProvinceCapitalQuestions(age: AgeGroup): QuizQuestion[] {
  const count = age === "sd-akhir" ? 8 : 6;
  const picks = shuffle(PROVINCES).slice(0, count);
  return picks.map((p, i) => {
    const distractors = shuffle(PROVINCES.filter((x) => x.capital !== p.capital))
      .slice(0, 3)
      .map((x) => x.capital);
    const opts = shuffle([p.capital, ...distractors]);
    return {
      id: `pc-${i}`,
      hero: <div className="text-7xl text-center">{p.emoji}</div>,
      prompt: (
        <span>
          Apa ibukota dari <b>{p.name}</b>?
        </span>
      ),
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(p.capital),
      explanation: `Ibukota ${p.name} adalah ${p.capital}.`,
    };
  });
}

// ─────── Traditional Knowledge (rumah/makanan/tarian) ───────

export function buildTraditionalQuestions(age: AgeGroup): QuizQuestion[] {
  const count = age === "sd-akhir" ? 8 : 6;
  const picks = shuffle(PROVINCES).slice(0, count);
  return picks.map((p, i) => {
    // Rotasi jenis pertanyaan: rumah, makanan, tarian
    const kind = (i + Math.floor(Math.random() * 3)) % 3;
    let target: string;
    let allValues: string[];
    let label: string;
    if (kind === 0) {
      target = p.traditional.house;
      allValues = PROVINCES.map((x) => x.traditional.house);
      label = "rumah adat";
    } else if (kind === 1) {
      target = p.traditional.food;
      allValues = PROVINCES.map((x) => x.traditional.food);
      label = "makanan khas";
    } else {
      target = p.traditional.dance;
      allValues = PROVINCES.map((x) => x.traditional.dance);
      label = "tarian tradisional";
    }
    const distractors = shuffle(allValues.filter((v) => v !== target)).slice(0, 3);
    const opts = shuffle([target, ...distractors]);
    return {
      id: `tk-${i}-${kind}`,
      hero: <div className="text-7xl text-center">{p.emoji}</div>,
      prompt: (
        <span>
          Apa {label} dari <b>{p.name}</b>?
        </span>
      ),
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(target),
      explanation: `${label[0].toUpperCase() + label.slice(1)} ${p.name}: ${target}.`,
    };
  });
}
