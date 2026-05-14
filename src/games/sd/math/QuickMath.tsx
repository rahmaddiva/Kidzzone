import { InputAnswerGame } from "@/games/shared/InputAnswerGame";
import { useKidStore } from "@/store/kidStore";
import { buildQuickMathQuestions } from "@/data/sdContent/math";
import { useMemo } from "react";

export function QuickMath() {
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const questions = useMemo(() => buildQuickMathQuestions(ageGroup), [ageGroup]);

  return (
    <InputAnswerGame
      gameId="quick-math"
      title="Hitung Cepat"
      tutorial={
        <>
          Hitung soalnya, lalu ketik jawabannya pakai numpad. Untuk pecahan, tulis seperti <b>3/4</b>.
        </>
      }
      questions={questions}
    />
  );
}
