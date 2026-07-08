"use client";

import { BookOpen } from "lucide-react";
import type { Instrument } from "@/lib/types";
import { INSTRUMENTS } from "@/lib/instruments";

export interface UnitBannerProps {
  title: string;
  description: string;
  instrument: Instrument;
}

export default function UnitBanner({ title, description, instrument }: UnitBannerProps) {
  const theme = INSTRUMENTS[instrument];
  return (
    <div
      className={`flex items-center justify-between rounded-2xl ${theme.bg} ${theme.buttonShadow} p-4 text-white`}
    >
      <div>
        <h2 className="text-lg font-black">{title}</h2>
        <p className="text-sm font-semibold text-white/85">{description}</p>
      </div>
      <BookOpen size={28} strokeWidth={2.5} className="shrink-0 opacity-80" />
    </div>
  );
}
