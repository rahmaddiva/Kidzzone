import { useMemo } from "react";
import { InputAnswerGame } from "@/games/shared/InputAnswerGame";
import { useKidStore } from "@/store/kidStore";
import { buildWordBuilderQuestions } from "@/data/sdContent/reading";

export function WordBuilder() {
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const questions = useMemo(() => buildWordBuilderQuestions(ageGroup), [ageGroup]);

  return (
    <InputAnswerGame
      gameId="word-builder"
      title="Susun Kata"
      tutorial={
        <>
          Lihat gambarnya, lalu susun huruf jadi kata yang tepat. Pakai tombol huruf di bawah!
        </>
      }
      questions={questions}
    />
  );
}
