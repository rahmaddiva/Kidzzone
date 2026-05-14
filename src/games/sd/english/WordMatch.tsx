import { useMemo } from "react";
import { QuizGame } from "@/games/shared/QuizGame";
import { useKidStore } from "@/store/kidStore";
import { buildWordMatchQuestions } from "@/data/sdContent/english";

export function WordMatch() {
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const questions = useMemo(() => buildWordMatchQuestions(ageGroup), [ageGroup]);

  return (
    <QuizGame
      gameId="word-match"
      title="Word Match"
      tutorial={
        <>
          Pilih gambar yang sesuai dengan kata Bahasa Inggris yang ditampilkan.
        </>
      }
      questions={questions}
    />
  );
}
