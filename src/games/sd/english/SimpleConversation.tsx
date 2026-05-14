import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

interface Conv {
  prompt: string;
  emoji: string;
  correct: string;
  distractors: string[];
  meaning: string;
}

const POOL: Conv[] = [
  // Original 10
  { prompt: "Hello!", emoji: "👋", correct: "Hi, how are you?", distractors: ["Goodbye", "I'm hungry", "See you later"], meaning: "'Hello' = sapaan, biasanya dijawab tanya kabar." },
  { prompt: "How are you?", emoji: "🤔", correct: "I'm fine, thank you", distractors: ["My name is Andi", "It's sunny", "I love pizza"], meaning: "'How are you?' = apa kabar?" },
  { prompt: "What is your name?", emoji: "📛", correct: "My name is Sari", distractors: ["I'm fine", "I'm 10 years old", "I like apple"], meaning: "Pertanyaan menanyakan nama." },
  { prompt: "How old are you?", emoji: "🎂", correct: "I'm ten years old", distractors: ["I'm fine", "My name is Budi", "I'm hungry"], meaning: "Pertanyaan tentang umur." },
  { prompt: "Thank you!", emoji: "🙏", correct: "You're welcome", distractors: ["I'm sorry", "Goodnight", "Hello"], meaning: "Jawaban dari ucapan terima kasih." },
  { prompt: "Goodbye!", emoji: "👋", correct: "See you tomorrow", distractors: ["Hello", "Good morning", "I'm hungry"], meaning: "'Goodbye' = ucapan perpisahan." },
  { prompt: "I'm sorry", emoji: "😔", correct: "It's okay", distractors: ["Thank you", "Hello", "Goodnight"], meaning: "Jawaban saat seseorang minta maaf." },
  { prompt: "Good morning!", emoji: "☀️", correct: "Good morning, teacher", distractors: ["Goodnight", "I'm sorry", "I love it"], meaning: "Sapaan pagi hari." },
  { prompt: "Where do you live?", emoji: "🏠", correct: "I live in Jakarta", distractors: ["I'm 8 years old", "My name is Doni", "I like fish"], meaning: "Pertanyaan tentang tempat tinggal." },
  { prompt: "What is this?", emoji: "❓", correct: "This is a book", distractors: ["I'm fine", "Goodnight", "Yes, please"], meaning: "Pertanyaan benda apa itu." },
  // Tambahan
  { prompt: "Good night!", emoji: "🌙", correct: "Good night, sleep tight", distractors: ["Good morning", "Hello", "Thank you"], meaning: "Ucapan selamat tidur di malam hari." },
  { prompt: "Nice to meet you", emoji: "🤝", correct: "Nice to meet you too", distractors: ["I'm fine", "I'm sorry", "Yes, please"], meaning: "Senang bertemu denganmu — dijawab senada." },
  { prompt: "How is the weather today?", emoji: "🌤️", correct: "It's sunny", distractors: ["I'm 7 years old", "I love books", "My name is Tina"], meaning: "Pertanyaan tentang cuaca." },
  { prompt: "What day is today?", emoji: "📅", correct: "Today is Monday", distractors: ["I'm fine", "I love it", "Good night"], meaning: "Pertanyaan tentang hari." },
  { prompt: "Can you help me?", emoji: "🆘", correct: "Sure, no problem", distractors: ["I'm hungry", "Good morning", "Goodbye"], meaning: "Permintaan bantuan." },
  { prompt: "What time is it?", emoji: "⏰", correct: "It's three o'clock", distractors: ["I'm fine", "It's sunny", "My name is Ali"], meaning: "Pertanyaan tentang jam." },
  { prompt: "Are you hungry?", emoji: "🍔", correct: "Yes, I am hungry", distractors: ["I'm in Jakarta", "It's Monday", "I'm sorry"], meaning: "Pertanyaan tentang lapar." },
  { prompt: "What is your favorite color?", emoji: "🎨", correct: "My favorite color is blue", distractors: ["I'm 9 years old", "I'm fine", "I love pizza"], meaning: "Pertanyaan tentang warna favorit." },
  { prompt: "Excuse me", emoji: "🙋", correct: "Yes, can I help you?", distractors: ["Goodbye", "I'm hungry", "Good night"], meaning: "Permisi — dijawab dengan menawarkan bantuan." },
  { prompt: "May I borrow your pencil?", emoji: "✏️", correct: "Of course, here it is", distractors: ["I'm fine", "Goodbye", "Hello"], meaning: "Permintaan meminjam pensil." },
  { prompt: "Do you like ice cream?", emoji: "🍦", correct: "Yes, I love it", distractors: ["I'm sleepy", "I live in Bandung", "It's Monday"], meaning: "Pertanyaan suka/tidak es krim." },
  { prompt: "What do you do?", emoji: "👨‍🏫", correct: "I am a student", distractors: ["I'm fine", "I'm hungry", "I'm 10"], meaning: "Pertanyaan profesi." },
  { prompt: "How many siblings do you have?", emoji: "👨‍👩‍👧‍👦", correct: "I have one brother", distractors: ["I'm fine", "I love them", "Goodbye"], meaning: "Pertanyaan jumlah saudara." },
  { prompt: "Happy birthday!", emoji: "🎂", correct: "Thank you so much", distractors: ["I'm sorry", "Goodbye", "Good morning"], meaning: "Ucapan ulang tahun." },
  { prompt: "See you later", emoji: "👋", correct: "See you", distractors: ["Hello", "I'm fine", "Good morning"], meaning: "Ucapan perpisahan singkat." },
  { prompt: "I love you", emoji: "❤️", correct: "I love you too", distractors: ["Goodbye", "I'm hungry", "Yes please"], meaning: "Ungkapan kasih sayang — dijawab senada." },
  { prompt: "Where are you from?", emoji: "🌏", correct: "I am from Indonesia", distractors: ["I'm 11", "I love rice", "Goodbye"], meaning: "Pertanyaan asal negara." },
  { prompt: "Do you have a pet?", emoji: "🐶", correct: "Yes, I have a cat", distractors: ["I'm fine", "I love books", "Good night"], meaning: "Pertanyaan punya hewan peliharaan." },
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
  return picks.map((c, i) => {
    const opts = shuffle([c.correct, ...c.distractors]);
    return {
      id: `sc-${i}`,
      hero: (
        <div className="bg-cream border-2 border-bark/15 rounded-2xl p-3 text-center">
          <div className="text-4xl">{c.emoji}</div>
          <div className="font-display text-2xl text-cherry mt-1">"{c.prompt}"</div>
        </div>
      ),
      prompt: <span>Apa jawaban yang tepat?</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(c.correct),
      explanation: c.meaning,
    };
  });
}

export function SimpleConversation() {
  const questions = useMemo(() => build(), []);
  return (
    <QuizGame
      gameId="simple-conversation"
      title="Sapa & Jawab"
      tutorial={<>Lihat sapaan atau pertanyaan dalam Bahasa Inggris. Pilih jawaban yang paling tepat!</>}
      questions={questions}
    />
  );
}
