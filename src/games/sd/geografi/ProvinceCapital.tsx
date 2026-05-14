import { useMemo } from "react";
import { QuizGame } from "@/games/shared/QuizGame";
import { useKidStore } from "@/store/kidStore";
import { buildProvinceCapitalQuestions } from "@/data/sdContent/geografi";

export function ProvinceCapital() {
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const questions = useMemo(() => buildProvinceCapitalQuestions(ageGroup), [ageGroup]);

  return (
    <QuizGame
      gameId="province-capital"
      title="Tebak Ibukota"
      tutorial={
        <>
          Setiap provinsi di Indonesia punya ibukotanya sendiri. Pilih ibukota yang benar untuk provinsi yang ditampilkan.
        </>
      }
      questions={questions}
    />
  );
}
