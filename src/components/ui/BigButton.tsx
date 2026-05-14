import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { useSound } from "@/hooks/useSound";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "sky" | "grass" | "lavender";
type Size = "sm" | "md" | "lg" | "xl";

interface BigButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  silent?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-sun text-bark border-amber-700/30 hover:bg-yellow-300",
  secondary: "bg-cherry text-white border-rose-900/30 hover:bg-rose-400",
  ghost: "bg-white text-bark border-stone-300 hover:bg-stone-50",
  danger: "bg-rose-500 text-white border-rose-900/30 hover:bg-rose-400",
  sky: "bg-sky text-white border-sky-900/30 hover:bg-sky-400",
  grass: "bg-grass text-white border-emerald-900/30 hover:bg-emerald-400",
  lavender: "bg-lavender text-white border-purple-900/30 hover:bg-purple-400",
};

const sizeClasses: Record<Size, string> = {
  sm: "text-base px-4 py-2 rounded-2xl",
  md: "text-lg px-5 py-3 rounded-3xl",
  lg: "text-xl px-7 py-4 rounded-3xl",
  xl: "text-2xl px-9 py-5 rounded-[2rem]",
};

export function BigButton({
  className,
  variant = "primary",
  size = "lg",
  iconLeft,
  iconRight,
  children,
  onClick,
  silent,
  ...rest
}: BigButtonProps) {
  const { play } = useSound();
  return (
    <button
      {...rest}
      onClick={(e) => {
        if (!silent) play("click");
        onClick?.(e);
      }}
      className={clsx(
        "kz-no-select font-display font-semibold border-2",
        "shadow-chunky active:translate-y-1 active:shadow-none",
        "transition-all duration-150 inline-flex items-center justify-center gap-2",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </button>
  );
}
