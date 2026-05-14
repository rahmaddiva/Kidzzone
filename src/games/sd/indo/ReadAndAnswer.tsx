import { useMemo } from "react";
import { QuizGame } from "@/games/shared/QuizGame";
import { useKidStore } from "@/store/kidStore";
import { buildReadAndAnswerQuestions } from "@/data/sdContent/reading";

export function ReadAndAnswer() {
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const questions = useMemo(() => buildReadAndAnswerQuestions(ageGroup), [ageGroup]);

  return (
    <QuizGame
      gameId="read-and-answer"
      title="Baca & Jawab"
      tutorial={
        <>
          Baca paragrafnya dengan baik, lalu jawab pertanyaan tentang isi bacaan. Boleh baca ulang!
        </>
      }
      questions={questions}
    />
  );
}
