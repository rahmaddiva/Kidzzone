import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useKidStore } from "@/store/kidStore";
import { useAuthStore } from "@/store/authStore";
import { SoundManager } from "@/lib/sound";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Landing } from "@/routes/Landing";
import { ProfileSelect } from "@/routes/ProfileSelect";
import { IslandMap } from "@/routes/IslandMap";
import { IslandPage } from "@/routes/IslandPage";
import { Login, Register } from "@/routes/auth/AuthForm";
import { ParentDashboard } from "@/routes/ParentDashboard";
// TK games
import { LetterMatch } from "@/games/letters/LetterMatch";
import { AlphabetMemory } from "@/games/letters/AlphabetMemory";
import { LetterCatch } from "@/games/letters/LetterCatch";
import { SyllableJoin } from "@/games/letters/SyllableJoin";
import { VowelHunt } from "@/games/letters/VowelHunt";
import { CountTheFruit } from "@/games/numbers/CountTheFruit";
import { NumberMemory } from "@/games/numbers/NumberMemory";
import { BalloonPop } from "@/games/numbers/BalloonPop";
import { NumberOrder } from "@/games/numbers/NumberOrder";
import { AddSimple } from "@/games/numbers/AddSimple";
import { ColorSort } from "@/games/colors/ColorSort";
import { ShapeMemory } from "@/games/colors/ShapeMemory";
import { ShapeRunner } from "@/games/colors/ShapeRunner";
import { ColorMix } from "@/games/colors/ColorMix";
import { BiggerSmaller } from "@/games/colors/BiggerSmaller";
import { AnimalHabitat } from "@/games/science/AnimalHabitat";
import { NatureMemory } from "@/games/science/NatureMemory";
import { PlantGrow } from "@/games/science/PlantGrow";
import { AnimalSound } from "@/games/science/AnimalSound";
import { WeatherActivity } from "@/games/science/WeatherActivity";
// SD games
import { QuickMath } from "@/games/sd/math/QuickMath";
import { WordProblem } from "@/games/sd/math/WordProblem";
import { TimeRead } from "@/games/sd/math/TimeRead";
import { ShapeMath } from "@/games/sd/math/ShapeMath";
import { WordBuilder } from "@/games/sd/indo/WordBuilder";
import { ReadAndAnswer } from "@/games/sd/indo/ReadAndAnswer";
import { SynonymQuiz } from "@/games/sd/indo/SynonymQuiz";
import { SentenceOrder } from "@/games/sd/indo/SentenceOrder";
import { WordMatch } from "@/games/sd/english/WordMatch";
import { ListenAndPick } from "@/games/sd/english/ListenAndPick";
import { NumberInEnglish } from "@/games/sd/english/NumberInEnglish";
import { SimpleConversation } from "@/games/sd/english/SimpleConversation";
import { BodyParts } from "@/games/sd/science/BodyParts";
import { WaterCycle } from "@/games/sd/science/WaterCycle";
import { PlantParts } from "@/games/sd/science/PlantParts";
import { SolarSystem } from "@/games/sd/science/SolarSystem";
import { BlockCode } from "@/games/sd/logic/BlockCode";
import { PatternNext } from "@/games/sd/logic/PatternNext";
import { OddOneOut } from "@/games/sd/logic/OddOneOut";
import { RiddleQuiz } from "@/games/sd/logic/RiddleQuiz";
// SD extras (Fase 9B)
import { ProvinceCapital } from "@/games/sd/geografi/ProvinceCapital";
import { TraditionalKnowledge } from "@/games/sd/geografi/TraditionalKnowledge";
import { IslandSpotting } from "@/games/sd/geografi/IslandSpotting";
import { NeighborCountries } from "@/games/sd/geografi/NeighborCountries";
import { HeroQuiz } from "@/games/sd/sejarah/HeroQuiz";
import { TimelineSort } from "@/games/sd/sejarah/TimelineSort";
import { HeritageMatch } from "@/games/sd/sejarah/HeritageMatch";
import { NationalSymbols } from "@/games/sd/sejarah/NationalSymbols";
import { BranchingStory } from "@/games/sd/cerita/BranchingStory";
import { SpeedQuiz } from "@/games/sd/cerita/SpeedQuiz";
import { ProverbQuiz } from "@/games/sd/cerita/ProverbQuiz";
import { EmotionScene } from "@/games/sd/cerita/EmotionScene";

function RequireKid({ children }: { children: JSX.Element }) {
  const activeKid = useKidStore((s) => s.activeKid);
  const loaded = useKidStore((s) => s.loaded);
  if (!loaded) return <LoadingScreen message="Menyiapkan profilmu..." />;
  if (!activeKid) return <Navigate to="/profil" replace />;
  return children;
}

const GAMES = [
  // TK
  { path: "letter-match", el: <LetterMatch /> },
  { path: "alphabet-memory", el: <AlphabetMemory /> },
  { path: "letter-catch", el: <LetterCatch /> },
  { path: "syllable-join", el: <SyllableJoin /> },
  { path: "vowel-hunt", el: <VowelHunt /> },
  { path: "count-the-fruit", el: <CountTheFruit /> },
  { path: "number-memory", el: <NumberMemory /> },
  { path: "balloon-pop", el: <BalloonPop /> },
  { path: "number-order", el: <NumberOrder /> },
  { path: "add-simple", el: <AddSimple /> },
  { path: "color-sort", el: <ColorSort /> },
  { path: "shape-memory", el: <ShapeMemory /> },
  { path: "shape-runner", el: <ShapeRunner /> },
  { path: "color-mix", el: <ColorMix /> },
  { path: "bigger-smaller", el: <BiggerSmaller /> },
  { path: "animal-habitat", el: <AnimalHabitat /> },
  { path: "nature-memory", el: <NatureMemory /> },
  { path: "plant-grow", el: <PlantGrow /> },
  { path: "animal-sound", el: <AnimalSound /> },
  { path: "weather-activity", el: <WeatherActivity /> },
  // SD
  { path: "quick-math", el: <QuickMath /> },
  { path: "word-problem", el: <WordProblem /> },
  { path: "time-read", el: <TimeRead /> },
  { path: "shape-math", el: <ShapeMath /> },
  { path: "word-builder", el: <WordBuilder /> },
  { path: "read-and-answer", el: <ReadAndAnswer /> },
  { path: "synonym-quiz", el: <SynonymQuiz /> },
  { path: "sentence-order", el: <SentenceOrder /> },
  { path: "word-match", el: <WordMatch /> },
  { path: "listen-and-pick", el: <ListenAndPick /> },
  { path: "number-in-english", el: <NumberInEnglish /> },
  { path: "simple-conversation", el: <SimpleConversation /> },
  { path: "body-parts", el: <BodyParts /> },
  { path: "water-cycle", el: <WaterCycle /> },
  { path: "plant-parts", el: <PlantParts /> },
  { path: "solar-system", el: <SolarSystem /> },
  { path: "block-code", el: <BlockCode /> },
  { path: "pattern-next", el: <PatternNext /> },
  { path: "odd-one-out", el: <OddOneOut /> },
  { path: "riddle-quiz", el: <RiddleQuiz /> },
  // SD extras
  { path: "province-capital", el: <ProvinceCapital /> },
  { path: "traditional-knowledge", el: <TraditionalKnowledge /> },
  { path: "island-spotting", el: <IslandSpotting /> },
  { path: "neighbor-countries", el: <NeighborCountries /> },
  { path: "hero-quiz", el: <HeroQuiz /> },
  { path: "timeline-sort", el: <TimelineSort /> },
  { path: "heritage-match", el: <HeritageMatch /> },
  { path: "national-symbols", el: <NationalSymbols /> },
  { path: "branching-story", el: <BranchingStory /> },
  { path: "speed-quiz", el: <SpeedQuiz /> },
  { path: "proverb-quiz", el: <ProverbQuiz /> },
  { path: "emotion-scene", el: <EmotionScene /> },
];

export default function App() {
  const bootstrap = useKidStore((s) => s.bootstrap);
  const initAuth = useAuthStore((s) => s.init);

  useEffect(() => {
    SoundManager.init();
    initAuth();
    void bootstrap();
  }, [bootstrap, initAuth]);

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/profil" element={<ProfileSelect />} />
      <Route path="/orangtua" element={<ParentDashboard />} />
      <Route path="/orangtua/masuk" element={<Login />} />
      <Route path="/orangtua/daftar" element={<Register />} />
      <Route
        path="/peta"
        element={
          <RequireKid>
            <IslandMap />
          </RequireKid>
        }
      />
      <Route
        path="/pulau/:islandId"
        element={
          <RequireKid>
            <IslandPage />
          </RequireKid>
        }
      />
      {GAMES.map((g) => (
        <Route
          key={g.path}
          path={`/main/${g.path}`}
          element={<RequireKid>{g.el}</RequireKid>}
        />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
