import clsx from "clsx";

interface ProgressBarProps {
  value: number; // 0..1
  className?: string;
  color?: string;
  label?: string;
}

export function ProgressBar({ value, className, color = "bg-grass", label }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div className={clsx("w-full", className)}>
      {label && (
        <div className="flex justify-between text-sm font-semibold text-stone-700 mb-1">
          <span>{label}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div className="w-full h-4 rounded-full bg-white/70 border-2 border-stone-300 overflow-hidden">
        <div
          className={clsx("h-full rounded-full transition-all duration-500", color)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
