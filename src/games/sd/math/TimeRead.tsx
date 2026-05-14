import { useMemo } from "react";
import { QuizGame, type QuizQuestion } from "@/games/shared/QuizGame";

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

interface Time {
  h: number;
  m: number;
}

function fmt(t: Time) {
  return `${String(t.h).padStart(2, "0")}.${String(t.m).padStart(2, "0")}`;
}

function makeTime(easy: boolean): Time {
  if (easy) {
    // Simple half/quarter hours
    const h = rand(1, 11);
    const m = [0, 15, 30, 45][Math.floor(Math.random() * 4)];
    return { h, m };
  }
  return { h: rand(1, 11), m: rand(0, 11) * 5 };
}

function ClockSVG({ h, m }: { h: number; m: number }) {
  const minuteAngle = m * 6;
  const hourAngle = (h % 12) * 30 + m * 0.5;
  return (
    <svg viewBox="0 0 100 100" className="w-40 h-40 mx-auto">
      <circle cx="50" cy="50" r="46" fill="white" stroke="#6B4423" strokeWidth="3" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x1 = 50 + Math.cos(angle) * 40;
        const y1 = 50 + Math.sin(angle) * 40;
        const x2 = 50 + Math.cos(angle) * 44;
        const y2 = 50 + Math.sin(angle) * 44;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#6B4423" strokeWidth="2" />;
      })}
      {[12, 3, 6, 9].map((n) => {
        const i = n === 12 ? 0 : n;
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x = 50 + Math.cos(angle) * 33;
        const y = 50 + Math.sin(angle) * 33 + 4;
        return (
          <text
            key={n}
            x={x}
            y={y}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#6B4423"
          >
            {n}
          </text>
        );
      })}
      {/* hour hand */}
      <line
        x1="50"
        y1="50"
        x2={50 + Math.cos((hourAngle - 90) * (Math.PI / 180)) * 24}
        y2={50 + Math.sin((hourAngle - 90) * (Math.PI / 180)) * 24}
        stroke="#FF6B6B"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* minute hand */}
      <line
        x1="50"
        y1="50"
        x2={50 + Math.cos((minuteAngle - 90) * (Math.PI / 180)) * 36}
        y2={50 + Math.sin((minuteAngle - 90) * (Math.PI / 180)) * 36}
        stroke="#3FB8FF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="50" cy="50" r="3" fill="#6B4423" />
    </svg>
  );
}

function build(easy: boolean): QuizQuestion[] {
  const list: QuizQuestion[] = [];
  for (let i = 0; i < 6; i++) {
    const t = makeTime(easy);
    const correct = fmt(t);
    const distractors = new Set<string>();
    while (distractors.size < 3) {
      const dt = makeTime(easy);
      const s = fmt(dt);
      if (s !== correct) distractors.add(s);
    }
    const opts = shuffle([correct, ...Array.from(distractors)]);
    list.push({
      id: `tr-${i}`,
      hero: <ClockSVG h={t.h} m={t.m} />,
      prompt: <span>Pukul berapa yang ditunjukkan jam ini?</span>,
      options: opts.map((o) => ({ label: o })),
      correctIndex: opts.indexOf(correct),
    });
  }
  return list;
}

export function TimeRead() {
  // Use easier times — same for both age groups but SD Akhir gets non-quarter times
  const easy = false;
  const questions = useMemo(() => build(easy), [easy]);
  return (
    <QuizGame
      gameId="time-read"
      title="Baca Jam"
      tutorial={<>Lihat jarum jam (merah = jam, biru = menit), lalu pilih waktu yang benar dalam format <b>JJ.MM</b>.</>}
      questions={questions}
    />
  );
}
