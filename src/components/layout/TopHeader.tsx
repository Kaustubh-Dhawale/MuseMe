"use client";

import { Flame, Heart } from "lucide-react";
import type { Instrument } from "@/lib/types";
import { INSTRUMENTS } from "@/lib/instruments";

export interface TopHeaderProps {
  instrument: Instrument | null;
  streak: number;
  hearts: number;
}

export default function TopHeader({ instrument, streak, hearts }: TopHeaderProps) {
  const theme = instrument ? INSTRUMENTS[instrument] : null;

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-white">
      <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden>
            {theme?.emoji ?? "🎵"}
          </span>
          <span className={`text-sm font-extrabold uppercase tracking-wide ${theme?.text ?? "text-ink"}`}>
            {theme?.name ?? "MuseMe"}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-1 font-extrabold text-streak"
            title={`${streak}-day streak`}
          >
            <Flame size={22} fill="currentColor" strokeWidth={0} />
            {streak}
          </div>
          <div
            className="flex items-center gap-1 font-extrabold text-heart"
            title={`${hearts} hearts left`}
          >
            <Heart size={22} fill="currentColor" strokeWidth={0} />
            {hearts}
          </div>
        </div>
      </div>
    </header>
  );
}
