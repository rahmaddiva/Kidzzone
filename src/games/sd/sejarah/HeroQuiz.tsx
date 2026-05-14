import { useMemo } from "react";
import { QuizGame } from "@/games/shared/QuizGame";
import { useKidStore } from "@/store/kidStore";
import { buildHeroQuestions } from "@/data/sdContent/sejarah";

export function HeroQuiz() {
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const questions = useMemo(() => buildHeroQuestions(ageGroup), [ageGroup]);

  return (
    <QuizGame
      gameId="hero-quiz"
      title="Pahlawan Kita"
      tutorial={
        <>
          Para pahlawan telah berjuang untuk Indonesia. Kenali nama dan jasa mereka melalui kuis ini.
        </>
      }
      questions={questions}
    />
  );
}
