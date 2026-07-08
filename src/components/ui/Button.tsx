"use client";

import { forwardRef } from "react";

type Variant =
  | "primary" // gold — main CTA
  | "piano"
  | "guitar"
  | "violin"
  | "danger"
  | "ghost" // white with border
  | "locked";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-gold text-white shadow-[0_4px_0_var(--color-gold-dark)] hover:brightness-105",
  piano:
    "bg-piano text-white shadow-[0_4px_0_var(--color-piano-dark)] hover:brightness-105",
  guitar:
    "bg-guitar text-white shadow-[0_4px_0_var(--color-guitar-dark)] hover:brightness-105",
  violin:
    "bg-violin text-white shadow-[0_4px_0_var(--color-violin-dark)] hover:brightness-105",
  danger:
    "bg-heart text-white shadow-[0_4px_0_var(--color-violin-dark)] hover:brightness-105",
  ghost:
    "bg-white text-ink border-2 border-line shadow-[0_4px_0_var(--color-line)] hover:bg-line/30",
  locked: "bg-locked text-muted shadow-[0_4px_0_var(--color-locked-dark)]",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  fullWidth?: boolean;
}

/**
 * Duolingo-style "3D" button: a hard bottom shadow that collapses when
 * pressed, so the button physically sinks.
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", fullWidth, className = "", disabled, children, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={[
        "select-none rounded-2xl px-6 py-3 text-sm font-extrabold uppercase tracking-wide",
        "transition-all duration-100",
        disabled
          ? "cursor-not-allowed opacity-60"
          : "cursor-pointer active:translate-y-1 active:shadow-none",
        VARIANTS[variant],
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </button>
  );
});

export default Button;
