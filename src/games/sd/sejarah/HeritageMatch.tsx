import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface Heritage {
  name: string;
  emoji: string;
  origin: string;
  desc: string;
}

const HERITAGE: Heritage[] = [
  // Original 10
  { name: "Candi Borobudur", emoji: "🛕", origin: "Jawa Tengah", desc: "Candi Buddha terbesar di dunia" },
  { name: "Candi Prambanan", emoji: "🏛️", origin: "Yogyakarta", desc: "Candi Hindu dengan menara tinggi" },
  { name: "Keraton Yogyakarta", emoji: "👑", origin: "Yogyakarta", desc: "Istana Sultan yang masih aktif" },
  { name: "Wayang Kulit", emoji: "🎭", origin: "Jawa", desc: "Pertunjukan boneka kulit dengan gamelan" },
  { name: "Batik", emoji: "🎨", origin: "Indonesia", desc: "Kain bermotif yang dilukis dengan canting" },
  { name: "Angklung", emoji: "🎵", origin: "Jawa Barat", desc: "Alat musik bambu yang digoyang" },
  { name: "Tari Saman", emoji: "💃", origin: "Aceh", desc: "Tarian seribu tangan yang cepat" },
  { name: "Reog", emoji: "🦁", origin: "Ponorogo", desc: "Tarian dengan topeng kepala singa besar" },
  { name: "Pencak Silat", emoji: "🥋", origin: "Indonesia", desc: "Beladiri tradisional Nusantara" },
  { name: "Gamelan", emoji: "🎶", origin: "Jawa & Bali", desc: "Orkestra gong dan logam tradisional" },
  // Tambahan
  { name: "Tari Kecak", emoji: "🔥", origin: "Bali", desc: "Tarian dengan paduan suara 'cak cak cak'" },
  { name: "Tari Pendet", emoji: "🌺", origin: "Bali", desc: "Tarian persembahan dewa di Bali" },
  { name: "Sasando", emoji: "🎼", origin: "NTT", desc: "Alat musik petik dari daun lontar" },
  { name: "Tari Piring", emoji: "🍽️", origin: "Sumatera Barat", desc: "Tarian dengan piring di tangan" },
  { name: "Rumah Gadang", emoji: "🏠", origin: "Sumatera Barat", desc: "Rumah adat Minangkabau dengan atap melengkung" },
  { name: "Rumah Tongkonan", emoji: "🏘️", origin: "Sulawesi Selatan", desc: "Rumah adat Toraja yang menjulang" },
  { name: "Rumah Honai", emoji: "⛺", origin: "Papua", desc: "Rumah adat suku Dani berbentuk jamur" },
  { name: "Tari Tor-Tor", emoji: "🥁", origin: "Sumatera Utara", desc: "Tarian Batak dengan iringan gondang" },
  { name: "Kecapi Suling", emoji: "🪈", origin: "Jawa Barat", desc: "Musik petik dan tiup khas Sunda" },
  { name: "Tari Jaipong", emoji: "💃", origin: "Jawa Barat", desc: "Tarian energik khas Sunda modern" },
  { name: "Tari Yapong", emoji: "👯", origin: "DKI Jakarta", desc: "Tarian Betawi yang ceria" },
  { name: "Tari Pakarena", emoji: "🪭", origin: "Sulawesi Selatan", desc: "Tarian kipas dari Makassar" },
  { name: "Wayang Orang", emoji: "🎭", origin: "Jawa Tengah", desc: "Pertunjukan wayang yang dimainkan manusia" },
  { name: "Tari Yospan", emoji: "🪶", origin: "Papua", desc: "Tarian persahabatan dari Papua" },
  { name: "Kolintang", emoji: "🎹", origin: "Sulawesi Utara", desc: "Alat musik pukul kayu khas Minahasa" },
  { name: "Tifa", emoji: "🥁", origin: "Maluku & Papua", desc: "Gendang panjang khas Indonesia Timur" },
  { name: "Tari Serimpi", emoji: "👘", origin: "Yogyakarta", desc: "Tarian klasik keraton yang anggun" },
  { name: "Tari Bedhaya", emoji: "👑", origin: "Yogyakarta", desc: "Tarian sakral keraton Jawa" },
  { name: "Rendang", emoji: "🍛", origin: "Sumatera Barat", desc: "Masakan daging berempah, salah satu makanan terlezat dunia" },
  { name: "Songket", emoji: "🧵", origin: "Sumatera & Bali", desc: "Kain tenun dengan benang emas/perak" },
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
  const picks = shuffle(HERITAGE).slice(0, 6);
  return picks.map((h, i) => {
    const askOrigin = i % 2 === 0;
    if (askOrigin) {
      const distractors = shuffle(HERITAGE.filter((x) => x.origin !== h.origin).map((x) => x.origin))
        .filter((x, idx, arr) => arr.indexOf(x) === idx) // unique
        .slice(0, 3);
      while (distractors.length < 3) distractors.push("Sumatera Utara");
      const opts = shuffle([h.origin, ...distractors]);
      return {
        id: `hm-${i}`,
        hero: (
          <div className="text-center">
            <div className="text-7xl">{h.emoji}</div>
            <div className="font-display text-2xl text-bark mt-1">{h.name}</div>
          </div>
        ),
        prompt: <span>Dari mana asal <b>{h.name}</b>?</span>,
        options: opts.map((o) => ({ label: o })),
        correctIndex: opts.indexOf(h.origin),
        explanation: h.desc,
      };
    }
    const distractors = shuffle(HERITAGE.filter((x) => x.name !== h.name).map((x) => x.name)).slice(0, 3);
    const opts = shuffle([h.name, ...distractors]);
    return {
      id: `hm-${i}`,
      hero: (
        <div className="text-center">
          <div className="text-7xl">{h.emoji}</div>
          <div className="text-stone-700 italic mt-1">"{h.desc}"</div>
        </div>
      ),
      prompt: <span>Apa nama warisan budaya ini?</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(h.name),
    };
  });
}

export function HeritageMatch() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="heritage-match"
      title="Warisan Budaya"
      tutorial={<>Indonesia punya banyak warisan budaya, dari candi sampai tarian. Kenali nama dan asalnya!</>}
      questions={questions}
    />
  );
}
