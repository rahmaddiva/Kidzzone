import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface SynPair {
  word: string;
  synonyms: string[];
  antonyms: string[];
}

const POOL: SynPair[] = [
  { word: "besar", synonyms: ["raksasa", "luas"], antonyms: ["kecil", "mungil"] },
  { word: "cepat", synonyms: ["kilat", "lekas"], antonyms: ["lambat", "pelan"] },
  { word: "pintar", synonyms: ["cerdas", "pandai"], antonyms: ["bodoh", "tolol"] },
  { word: "bahagia", synonyms: ["senang", "gembira"], antonyms: ["sedih", "duka"] },
  { word: "sulit", synonyms: ["susah", "rumit"], antonyms: ["mudah", "gampang"] },
  { word: "tinggi", synonyms: ["jangkung", "menjulang"], antonyms: ["rendah", "pendek"] },
  { word: "berani", synonyms: ["nekat", "tabah"], antonyms: ["takut", "penakut"] },
  { word: "rajin", synonyms: ["tekun", "giat"], antonyms: ["malas", "ogah"] },
  { word: "indah", synonyms: ["cantik", "elok"], antonyms: ["jelek", "buruk"] },
  { word: "kaya", synonyms: ["makmur", "berada"], antonyms: ["miskin", "fakir"] },
  { word: "panas", synonyms: ["hangat", "terik"], antonyms: ["dingin", "sejuk"] },
  { word: "ramai", synonyms: ["sibuk", "padat"], antonyms: ["sepi", "lengang"] },
  // Tambahan
  { word: "kuat", synonyms: ["perkasa", "tegap"], antonyms: ["lemah", "ringkih"] },
  { word: "baru", synonyms: ["anyar", "modern"], antonyms: ["lama", "kuno"] },
  { word: "bersih", synonyms: ["rapi", "higienis"], antonyms: ["kotor", "jorok"] },
  { word: "jujur", synonyms: ["tulus", "lurus"], antonyms: ["bohong", "dusta"] },
  { word: "hemat", synonyms: ["irit", "cermat"], antonyms: ["boros", "royal"] },
  { word: "luas", synonyms: ["lebar", "besar"], antonyms: ["sempit", "ciut"] },
  { word: "tebal", synonyms: ["kental", "padat"], antonyms: ["tipis", "encer"] },
  { word: "berat", synonyms: ["padat", "muat"], antonyms: ["ringan", "enteng"] },
  { word: "manis", synonyms: ["legit", "lezat"], antonyms: ["pahit", "asam"] },
  { word: "lembut", synonyms: ["halus", "lunak"], antonyms: ["kasar", "keras"] },
  { word: "terang", synonyms: ["benderang", "cerah"], antonyms: ["gelap", "redup"] },
  { word: "muda", synonyms: ["belia", "remaja"], antonyms: ["tua", "renta"] },
  { word: "cantik", synonyms: ["jelita", "rupawan"], antonyms: ["jelek", "buruk rupa"] },
  { word: "rendah hati", synonyms: ["tawadhu", "santun"], antonyms: ["sombong", "angkuh"] },
  { word: "sabar", synonyms: ["tenang", "tabah"], antonyms: ["emosi", "marah"] },
  { word: "gembira", synonyms: ["riang", "ceria"], antonyms: ["murung", "muram"] },
  { word: "mudah", synonyms: ["gampang", "ringan"], antonyms: ["sulit", "rumit"] },
  { word: "panjang", synonyms: ["lonjor", "memanjang"], antonyms: ["pendek", "ringkas"] },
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
    const askSyn = i % 2 === 0;
    const correct = askSyn ? p.synonyms[0] : p.antonyms[0];
    // distractor pool: ambil dari kata-kata lain
    const others = shuffle(POOL.filter((x) => x.word !== p.word)).slice(0, 3);
    const distractors = others.map((o) => (askSyn ? o.antonyms[0] : o.synonyms[0]));
    const opts = shuffle([correct, ...distractors]);
    return {
      id: `sy-${i}`,
      prompt: (
        <span>
          {askSyn ? "Sinonim (sama makna)" : "Antonim (lawan kata)"} dari{" "}
          <b className="text-cherry">"{p.word}"</b> adalah?
        </span>
      ),
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(correct),
      explanation: askSyn
        ? `Sinonim "${p.word}" antara lain: ${p.synonyms.join(", ")}.`
        : `Antonim "${p.word}" antara lain: ${p.antonyms.join(", ")}.`,
    };
  });
}

export function SynonymQuiz() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="synonym-quiz"
      title="Sinonim Antonim"
      tutorial={<>Sinonim = kata yang sama makna. Antonim = lawan kata. Pilih sesuai pertanyaan!</>}
      questions={questions}
    />
  );
}
