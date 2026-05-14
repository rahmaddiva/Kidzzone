import { useMemo } from "react";
import { QuizGame } from "@/games/shared/QuizGame";
import { useKidStore } from "@/store/kidStore";
import { buildBodyPartsQuestions } from "@/data/sdContent/science";

export function BodyParts() {
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const questions = useMemo(() => buildBodyPartsQuestions(ageGroup), [ageGroup]);

  return (
    <QuizGame
      gameId="body-parts"
      title="Tubuh & Fungsi"
      tutorial={
        <>
          Setiap organ tubuh punya fungsinya masing-masing. Cocokkan organ dengan fungsi yang tepat!
        </>
      }
      questions={questions}
    />
  );
}
