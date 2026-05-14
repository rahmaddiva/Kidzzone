import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { GameShell, type GameShellChildProps } from "@/games/shared/GameShell";
import { SequenceBuilder, type BlockDef } from "@/games/shared/SequenceBuilder";
import { getGame, getIsland } from "@/data/islands";
import { useKidStore } from "@/store/kidStore";
import type { AgeGroup } from "@/types";

// ─────── Level definitions ───────

type Cell = "." | "#" | "G"; // empty, wall, goal

interface Level {
  grid: Cell[][];
  start: { x: number; y: number; dir: 0 | 1 | 2 | 3 }; // 0=N,1=E,2=S,3=W
  maxSteps: number;
  /** SD Akhir bisa dapat block tambahan loop */
  allowLoop?: boolean;
}

// Mini grid 5x4
function makeLevels(age: AgeGroup): Level[] {
  if (age === "sd-akhir") {
    return [
      {
        grid: [
          [".", ".", ".", ".", "."],
          [".", "#", "#", ".", "."],
          [".", ".", ".", "#", "."],
          [".", "#", ".", ".", "G"],
        ],
        start: { x: 0, y: 0, dir: 1 },
        maxSteps: 8,
        allowLoop: true,
      },
      {
        grid: [
          [".", ".", "#", ".", "."],
          [".", "#", ".", ".", "."],
          [".", ".", ".", "#", "."],
          ["#", ".", ".", ".", "G"],
        ],
        start: { x: 0, y: 0, dir: 2 },
        maxSteps: 9,
        allowLoop: true,
      },
      {
        grid: [
          [".", ".", ".", ".", "G"],
          [".", "#", "#", ".", "#"],
          [".", ".", "#", ".", "."],
          [".", "#", ".", ".", "."],
        ],
        start: { x: 0, y: 0, dir: 1 },
        maxSteps: 10,
        allowLoop: true,
      },
      {
        grid: [
          [".", ".", ".", ".", "."],
          ["#", "#", ".", "#", "."],
          [".", ".", ".", "#", "."],
          [".", "#", "#", ".", "G"],
        ],
        start: { x: 0, y: 0, dir: 2 },
        maxSteps: 10,
        allowLoop: true,
      },
      {
        grid: [
          ["G", ".", "#", ".", "."],
          [".", ".", ".", ".", "."],
          [".", "#", "#", "#", "."],
          [".", ".", ".", ".", "."],
        ],
        start: { x: 4, y: 3, dir: 0 },
        maxSteps: 10,
        allowLoop: true,
      },
    ];
  }
  // SD Awal — lebih sederhana, gerakan linier
  return [
    {
      grid: [
        [".", ".", ".", ".", "G"],
        [".", "#", ".", ".", "."],
        [".", ".", ".", ".", "."],
      ],
      start: { x: 0, y: 0, dir: 1 },
      maxSteps: 6,
    },
    {
      grid: [
        [".", "#", ".", ".", "."],
        [".", ".", ".", "#", "."],
        [".", "#", ".", ".", "G"],
      ],
      start: { x: 0, y: 0, dir: 1 },
      maxSteps: 7,
    },
    {
      grid: [
        [".", ".", ".", ".", "."],
        [".", "#", "#", ".", "."],
        [".", ".", ".", "#", "G"],
      ],
      start: { x: 0, y: 0, dir: 2 },
      maxSteps: 8,
    },
    {
      grid: [
        [".", ".", "#", ".", "G"],
        [".", "#", ".", ".", "."],
        [".", ".", ".", "#", "."],
      ],
      start: { x: 0, y: 0, dir: 1 },
      maxSteps: 8,
    },
    {
      grid: [
        ["G", ".", ".", ".", "."],
        [".", "#", "#", ".", "."],
        [".", ".", ".", ".", "."],
      ],
      start: { x: 4, y: 2, dir: 3 },
      maxSteps: 8,
    },
  ];
}

const PALETTE_BASE: BlockDef[] = [
  { id: "fwd", label: "Maju", emoji: "⬆", color: "bg-sky text-white" },
  { id: "left", label: "Kiri", emoji: "⬅", color: "bg-lavender text-white" },
  { id: "right", label: "Kanan", emoji: "➡", color: "bg-lavender text-white" },
];

const PALETTE_LOOP: BlockDef[] = [
  ...PALETTE_BASE,
  { id: "loop2", label: "Ulangi 2", emoji: "🔁", color: "bg-cherry text-white" },
  { id: "loop3", label: "Ulangi 3", emoji: "🔄", color: "bg-cherry text-white" },
];

// ─────── Game ───────

export function BlockCode() {
  const game = getGame("block-code")!;
  const island = getIsland(game.islandId)!;
  const activeKid = useKidStore((s) => s.activeKid);
  const ageGroup = activeKid?.ageGroup === "sd-akhir" ? "sd-akhir" : "sd-awal";
  const levels = useMemo(() => makeLevels(ageGroup), [ageGroup]);

  return (
    <GameShell
      gameId="block-code"
      island={island}
      title={game.title}
      tutorial={
        <>
          Susun perintah agar robot 🤖 sampai ke 🎯. {ageGroup === "sd-akhir" && "Kamu bisa pakai 'Ulangi N' untuk mengulang langkah berikutnya."}
        </>
      }
    >
      {(p) => <Stage {...p} levels={levels} />}
    </GameShell>
  );
}

interface StageProps {
  levels: Level[];
}

function Stage({ finish, onCorrect, onWrong, setProgress, levels }: GameShellChildProps & StageProps) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [robot, setRobot] = useState(levels[0].start);
  const [running, setRunning] = useState(false);
  const [attempts, setAttempts] = useState<number[]>(levels.map(() => 0));
  const finishedRef = useRef(false);

  const level = levels[levelIdx];
  const palette = level.allowLoop ? PALETTE_LOOP : PALETTE_BASE;

  useEffect(() => {
    setRobot(levels[levelIdx].start);
  }, [levelIdx, levels]);

  function expandProgram(ids: string[]): string[] {
    // Expand "loop2" / "loop3" — they multiply the NEXT block.
    const out: string[] = [];
    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      if (id === "loop2" || id === "loop3") {
        const n = id === "loop2" ? 2 : 3;
        const next = ids[i + 1];
        if (!next) continue;
        for (let k = 0; k < n; k++) out.push(next);
        i++;
      } else {
        out.push(id);
      }
    }
    return out;
  }

  async function run(programIds: string[]) {
    if (running || finishedRef.current) return;
    setRunning(true);
    const expanded = expandProgram(programIds);
    let pos = level.start;
    setRobot(pos);

    for (const cmd of expanded) {
      await wait(380);
      if (cmd === "fwd") {
        const next = move(pos, level.grid);
        if (!next) {
          // hit wall or out of bounds — fail
          break;
        }
        pos = next;
      } else if (cmd === "left") {
        pos = { ...pos, dir: ((pos.dir + 3) % 4) as 0 | 1 | 2 | 3 };
      } else if (cmd === "right") {
        pos = { ...pos, dir: ((pos.dir + 1) % 4) as 0 | 1 | 2 | 3 };
      }
      setRobot(pos);
    }

    await wait(200);
    const reached = level.grid[pos.y]?.[pos.x] === "G";
    if (reached) {
      onCorrect();
      const nextLevel = levelIdx + 1;
      setProgress(nextLevel / levels.length);
      if (nextLevel >= levels.length) {
        finishedRef.current = true;
        const totalAttempts = attempts.reduce((a, b) => a + b, 0) + 1;
        const stars = totalAttempts <= levels.length ? 3 : totalAttempts <= levels.length * 2 ? 2 : 1;
        const score = Math.max(0, 1000 - totalAttempts * 50);
        setTimeout(() => finish({ stars, score }), 600);
      } else {
        setTimeout(() => {
          setLevelIdx(nextLevel);
          setRunning(false);
        }, 700);
      }
    } else {
      onWrong();
      setAttempts((a) => {
        const c = [...a];
        c[levelIdx]++;
        return c;
      });
      setRobot(level.start);
      setTimeout(() => setRunning(false), 600);
    }
  }

  return (
    <div className="w-full">
      <div className="text-center mb-2 font-bold text-stone-700">
        Level {levelIdx + 1} / {levels.length}
        {attempts[levelIdx] > 0 && (
          <span className="ml-2 text-rose-500">❌ {attempts[levelIdx]}</span>
        )}
      </div>

      <SequenceBuilder
        palette={palette}
        maxSteps={level.maxSteps}
        running={running}
        runLabel={running ? "🤖 Berjalan..." : "▶ Jalankan"}
        onRun={run}
        preview={<World level={level} robot={robot} />}
      />
    </div>
  );
}

function World({ level, robot }: { level: Level; robot: { x: number; y: number; dir: 0 | 1 | 2 | 3 } }) {
  const rows = level.grid.length;
  const cols = level.grid[0].length;
  return (
    <div
      className="grid gap-1 mx-auto"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        maxWidth: 360,
      }}
    >
      {level.grid.map((row, y) =>
        row.map((cell, x) => (
          <div
            key={`${x}-${y}`}
            className={clsx(
              "aspect-square rounded-lg border-2 flex items-center justify-center relative",
              cell === "#" && "bg-stone-700 border-stone-900",
              cell === "G" && "bg-sun border-amber-700",
              cell === "." && "bg-emerald-100 border-emerald-300"
            )}
          >
            {cell === "G" && <span className="text-2xl">🎯</span>}
            <AnimatePresence>
              {robot.x === x && robot.y === y && (
                <motion.div
                  layoutId="robot"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    rotate: robot.dir * 90,
                  }}
                  transition={{ type: "spring", stiffness: 240 }}
                  className="absolute inset-0 flex items-center justify-center text-2xl"
                >
                  🤖
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))
      )}
      <div
        className="col-span-full text-xs font-bold text-center mt-1"
        style={{ gridColumn: `1 / -1` }}
      >
        Kotak hitam = tembok · 🎯 = tujuan · 🤖 = robot menghadap arah panah
      </div>
    </div>
  );
}

function move(pos: { x: number; y: number; dir: 0 | 1 | 2 | 3 }, grid: Cell[][]) {
  const dx = pos.dir === 1 ? 1 : pos.dir === 3 ? -1 : 0;
  const dy = pos.dir === 2 ? 1 : pos.dir === 0 ? -1 : 0;
  const nx = pos.x + dx;
  const ny = pos.y + dy;
  if (ny < 0 || ny >= grid.length || nx < 0 || nx >= grid[0].length) return null;
  if (grid[ny][nx] === "#") return null;
  return { x: nx, y: ny, dir: pos.dir };
}

function wait(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
