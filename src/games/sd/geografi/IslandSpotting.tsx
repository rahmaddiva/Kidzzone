import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface Island {
  name: string;
  emoji: string;
  hint: string;
}

const ISLANDS_DATA: Island[] = [
  // Original 8
  { name: "Sumatera", emoji: "🌋", hint: "Pulau dengan Danau Toba & Bukit Barisan" },
  { name: "Jawa", emoji: "🏯", hint: "Pulau terpadat penduduk Indonesia" },
  { name: "Kalimantan", emoji: "🦧", hint: "Habitat asli Orangutan" },
  { name: "Sulawesi", emoji: "🐃", hint: "Berbentuk seperti huruf K, ada Tana Toraja" },
  { name: "Papua", emoji: "🦜", hint: "Pulau paling timur, rumah burung Cenderawasih" },
  { name: "Bali", emoji: "🏝️", hint: "Pulau Dewata dengan tarian Kecak" },
  { name: "Lombok", emoji: "🌺", hint: "Tetangga Bali, terkenal Gunung Rinjani" },
  { name: "Komodo", emoji: "🦎", hint: "Rumah hewan kadal raksasa" },
  // Tambahan
  { name: "Madura", emoji: "🐂", hint: "Pulau di timur Jawa, terkenal Karapan Sapi" },
  { name: "Bangka", emoji: "⚪", hint: "Pulau di Sumatera, terkenal hasil timah" },
  { name: "Belitung", emoji: "🪨", hint: "Pulau dengan pantai berbatu granit besar" },
  { name: "Nias", emoji: "🪨", hint: "Pulau dengan tradisi lompat batu" },
  { name: "Bintan", emoji: "🏖️", hint: "Pulau resor di Kepulauan Riau" },
  { name: "Batam", emoji: "🏙️", hint: "Pulau industri & wisata dekat Singapura" },
  { name: "Halmahera", emoji: "🌶️", hint: "Pulau terbesar di Maluku Utara" },
  { name: "Buru", emoji: "🌳", hint: "Pulau di Maluku, terkenal kayu putih" },
  { name: "Seram", emoji: "🌴", hint: "Pulau terbesar di Maluku" },
  { name: "Sumbawa", emoji: "🐎", hint: "Pulau di NTB, terkenal kuda & madu" },
  { name: "Sumba", emoji: "🐎", hint: "Pulau dengan Pasola dan kuda Sandelwood" },
  { name: "Flores", emoji: "🌋", hint: "Pulau di NTT dengan Danau Kelimutu tiga warna" },
  { name: "Bawean", emoji: "🦌", hint: "Pulau kecil di utara Madura, ada rusa endemik" },
  { name: "Karimun Jawa", emoji: "🐠", hint: "Kepulauan wisata bahari di Laut Jawa" },
  { name: "Sangihe", emoji: "🌊", hint: "Pulau utara Sulawesi dekat Filipina" },
  { name: "Talaud", emoji: "🐟", hint: "Kepulauan terluar Indonesia di utara" },
  { name: "Natuna", emoji: "⛵", hint: "Kepulauan di Laut China Selatan" },
  { name: "Mentawai", emoji: "🏄", hint: "Kepulauan di Sumatera Barat, terkenal ombak surfing" },
  { name: "Simeulue", emoji: "🦞", hint: "Pulau di Aceh, terkenal lobster" },
  { name: "Wakatobi", emoji: "🐢", hint: "Kepulauan di Sulawesi Tenggara, taman laut" },
  { name: "Raja Ampat", emoji: "🐠", hint: "Empat kepulauan di Papua Barat dengan keanekaragaman laut" },
  { name: "Misool", emoji: "🪸", hint: "Pulau di Raja Ampat dengan karang spektakuler" },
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
  const picks = shuffle(ISLANDS_DATA).slice(0, 6);
  return picks.map((p, i) => {
    const distractors = shuffle(ISLANDS_DATA.filter((x) => x.name !== p.name).map((x) => x.name)).slice(0, 3);
    const opts = shuffle([p.name, ...distractors]);
    return {
      id: `is-${i}`,
      hero: (
        <div className="text-center">
          <div className="text-7xl">{p.emoji}</div>
          <div className="text-stone-700 text-base mt-1 italic">"{p.hint}"</div>
        </div>
      ),
      prompt: <span>Pulau apa ini?</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(p.name),
    };
  });
}

export function IslandSpotting() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="island-spotting"
      title="Pulau Indonesia"
      tutorial={<>Setiap pulau di Indonesia punya keunikannya. Tebak nama pulau dari ciri khasnya!</>}
      questions={questions}
    />
  );
}
