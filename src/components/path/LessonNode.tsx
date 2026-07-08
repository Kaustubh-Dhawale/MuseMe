"use client";

import { motion } from "framer-motion";
import { Check, Lock, Star } from "lucide-react";
import type { Instrument } from "@/lib/types";
import { INSTRUMENTS } from "@/lib/instruments";

export type NodeState = "locked" | "active" | "completed";

export interface LessonNodeProps {
  title: string;
  state: NodeState;
  instrument: Instrument;
  /** horizontal offset in px to create the winding path */
  offset: number;
  onClick?: () => void;
}

export default function LessonNode({
  title,
  state,
  instrument,
  offset,
  onClick,
}: LessonNodeProps) {
  const theme = INSTRUMENTS[instrument];

  const face =
    state === "locked"
      ? "bg-locked shadow-[0_6px_0_var(--color-locked-dark)] text-muted cursor-not-allowed"
      : state === "completed"
        ? `bg-gold shadow-[0_6px_0_var(--color-gold-dark)] text-white cursor-pointer`
        : `${theme.bg} ${theme.buttonShadow.replace("0_4px_0", "0_6px_0")} text-white cursor-pointer`;

  const Icon = state === "locked" ? Lock : state === "completed" ? Check : Star;

  return (
    <div
      className="relative flex flex-col items-center"
      style={{ transform: `translateX(${offset}px)` }}
    >
      {state === "active" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: [0, -5, 0] }}
          transition={{ y: { repeat: Infinity, duration: 1.4, ease: "easeInOut" } }}
          className={`absolute -top-9 z-10 rounded-xl border-2 border-line bg-white px-3 py-1 text-xs font-black uppercase tracking-widest ${theme.text}`}
        >
          Start
          <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-line bg-white" />
        </motion.div>
      )}

      <motion.button
        aria-label={`${title} — ${state}`}
        disabled={state === "locked"}
        onClick={onClick}
        whileTap={state === "locked" ? undefined : { scale: 0.9 }}
        className={`flex h-[70px] w-[70px] items-center justify-center rounded-full border-b-0 transition-all ${face} ${
          state !== "locked" ? "active:translate-y-1 active:shadow-none" : ""
        }`}
      >
        <Icon size={30} strokeWidth={3} />
      </motion.button>

      <span
        className={`mt-2 max-w-28 text-center text-xs font-bold leading-tight ${
          state === "locked" ? "text-muted" : "text-ink"
        }`}
      >
        {title}
      </span>
    </div>
  );
}
