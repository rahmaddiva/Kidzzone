import { useMemo } from "react";
import { QuizGame } from "@/games/shared/QuizGame";
import { useKidStore } from "@/store/kidStore";
import { buildPatternQuestions } from "@/data/sdContent/logic";

export function PatternNext() {
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const questions = useMemo(() => buildPatternQuestions(ageGroup), [ageGroup]);

  return (
    <QuizGame
      gameId="pattern-next"
      title="Pola Lanjutan"
      tutorial={
        <>
          Lihat urutan angka atau bentuknya, cari polanya, lalu pilih jawaban yang tepat untuk mengganti '?'.
        </>
      }
      questions={questions}
    />
  );
}
