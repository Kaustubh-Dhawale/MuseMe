"use client";

import { motion } from "framer-motion";

export interface ProgressBarProps {
  /** 0 – 1 */
  value: number;
  /** Tailwind bg-* class for the fill */
  colorClass?: string;
  className?: string;
}

export default function ProgressBar({
  value,
  colorClass = "bg-guitar",
  className = "",
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`h-4 w-full overflow-hidden rounded-full bg-line ${className}`}
    >
      <motion.div
        className={`h-full rounded-full ${colorClass}`}
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        {/* subtle top highlight, like Duolingo's bars */}
        <div className="mx-2 mt-1 h-1 rounded-full bg-white/30" />
      </motion.div>
    </div>
  );
}
