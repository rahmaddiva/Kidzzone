import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export interface BlockDef {
  id: string;
  label: string;
  emoji: string;
  /** untuk pewarnaan */
  color?: string;
}

interface SequenceBuilderProps {
  /** kotak perintah yang bisa dipilih */
  palette: BlockDef[];
  /** jumlah maksimum slot di program */
  maxSteps: number;
  /** label tombol jalankan */
  runLabel?: string;
  /** disable selama animasi run */
  running?: boolean;
  /** dipanggil saat user klik Jalankan */
  onRun: (program: string[]) => void;
  /** custom hint atau preview */
  preview?: ReactNode;
}

export function SequenceBuilder({
  palette,
  maxSteps,
  runLabel = "▶ Jalankan",
  running,
  onRun,
  preview,
}: SequenceBuilderProps) {
  const [program, setProgram] = useState<BlockDef[]>([]);

  function addBlock(b: BlockDef) {
    if (running) return;
    if (program.length >= maxSteps) return;
    setProgram((p) => [...p, b]);
  }

  function removeAt(idx: number) {
    if (running) return;
    setProgram((p) => p.filter((_, i) => i !== idx));
  }

  function clear() {
    if (running) return;
    setProgram([]);
  }

  return (
    <div className="flex flex-col gap-3 w-full max-w-xl mx-auto">
      {/* Preview / world */}
      {preview && (
        <div className="bg-white border-4 border-bark/15 rounded-3xl shadow-soft p-3">
          {preview}
        </div>
      )}

      {/* Program slots */}
      <div className="bg-cream border-4 border-bark/15 rounded-3xl p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-stone-700 text-sm">
            Program ({program.length}/{maxSteps})
          </span>
          <button
            onClick={clear}
            disabled={running || program.length === 0}
            className="kz-no-select text-xs font-bold bg-rose-200 border-2 border-rose-700/40 rounded-full px-2 py-1 disabled:opacity-50"
          >
            Hapus Semua
          </button>
        </div>
        <div className="flex flex-wrap gap-2 min-h-[64px]">
          <AnimatePresence>
            {program.map((b, i) => (
              <motion.button
                key={`${b.id}-${i}`}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                onClick={() => removeAt(i)}
                disabled={running}
                className={clsx(
                  "kz-no-select rounded-2xl border-4 border-bark/30 px-3 py-2 shadow-chunky font-display text-base flex items-center gap-1",
                  b.color ?? "bg-sun text-bark"
                )}
              >
                <span className="text-xl">{b.emoji}</span>
                <span>{b.label}</span>
                <span className="text-xs opacity-60 ml-1">✕</span>
              </motion.button>
            ))}
          </AnimatePresence>
          {program.length === 0 && (
            <span className="text-stone-400 italic self-center px-2">
              Pilih perintah dari bawah →
            </span>
          )}
        </div>
      </div>

      {/* Palette */}
      <div className="bg-white border-4 border-bark/15 rounded-3xl p-3">
        <div className="font-bold text-stone-700 text-sm mb-2">Perintah</div>
        <div className="flex flex-wrap gap-2 justify-center">
          {palette.map((b) => (
            <button
              key={b.id}
              onClick={() => addBlock(b)}
              disabled={running || program.length >= maxSteps}
              className={clsx(
                "kz-no-select rounded-2xl border-4 border-bark/30 px-3 py-2 shadow-chunky font-display text-base flex items-center gap-1 active:translate-y-1 active:shadow-none disabled:opacity-50",
                b.color ?? "bg-sky text-white"
              )}
            >
              <span className="text-xl">{b.emoji}</span>
              <span>{b.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Run button */}
      <button
        disabled={running || program.length === 0}
        onClick={() => onRun(program.map((b) => b.id))}
        className="kz-no-select rounded-3xl bg-grass border-4 border-emerald-900/30 shadow-chunky font-display text-2xl text-white py-4 active:translate-y-1 active:shadow-none disabled:opacity-50"
      >
        {runLabel}
      </button>
    </div>
  );
}
