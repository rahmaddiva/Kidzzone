import { useMemo } from "react";
import { QuizGame } from "@/games/shared/QuizGame";
import { useKidStore } from "@/store/kidStore";
import { buildTraditionalQuestions } from "@/data/sdContent/geografi";

export function TraditionalKnowledge() {
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const questions = useMemo(() => buildTraditionalQuestions(ageGroup), [ageGroup]);

  return (
    <QuizGame
      gameId="traditional-knowledge"
      title="Khas Daerah"
      tutorial={
        <>
          Indonesia kaya budaya. Yuk tebak rumah adat, makanan khas, dan tarian tradisional dari setiap daerah!
        </>
      }
      questions={questions}
    />
  );
}
