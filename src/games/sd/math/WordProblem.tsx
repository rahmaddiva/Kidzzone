import { useMemo } from "react";
import { QuizGame } from "@/games/shared/QuizGame";
import { useKidStore } from "@/store/kidStore";
import { buildWordProblemQuestions } from "@/data/sdContent/math";

export function WordProblem() {
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const questions = useMemo(() => buildWordProblemQuestions(ageGroup), [ageGroup]);

  return (
    <QuizGame
      gameId="word-problem"
      title="Soal Cerita"
      tutorial={
        <>
          Baca ceritanya pelan-pelan, lalu pilih jawaban yang benar. Hitung dulu di kepala atau di kertas, baru pilih!
        </>
      }
      questions={questions}
    />
  );
}
