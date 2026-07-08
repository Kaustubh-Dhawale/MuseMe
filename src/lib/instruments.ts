import type { Instrument } from "./types";

/**
 * Per-instrument theme. Class strings are written out literally so
 * Tailwind can see them at build time.
 */
export interface InstrumentTheme {
  name: string;
  tagline: string;
  emoji: string;
  bg: string;
  bgDark: string;
  bgSoft: string;
  text: string;
  border: string;
  buttonShadow: string;
}

export const INSTRUMENTS: Record<Instrument, InstrumentTheme> = {
  piano: {
    name: "Piano",
    tagline: "88 keys, endless songs",
    emoji: "🎹",
    bg: "bg-piano",
    bgDark: "bg-piano-dark",
    bgSoft: "bg-piano-soft",
    text: "text-piano",
    border: "border-piano",
    buttonShadow: "shadow-[0_4px_0_var(--color-piano-dark)]",
  },
  guitar: {
    name: "Guitar",
    tagline: "Six strings, big feelings",
    emoji: "🎸",
    bg: "bg-guitar",
    bgDark: "bg-guitar-dark",
    bgSoft: "bg-guitar-soft",
    text: "text-guitar",
    border: "border-guitar",
    buttonShadow: "shadow-[0_4px_0_var(--color-guitar-dark)]",
  },
  violin: {
    name: "Violin",
    tagline: "Fretless and fearless",
    emoji: "🎻",
    bg: "bg-violin",
    bgDark: "bg-violin-dark",
    bgSoft: "bg-violin-soft",
    text: "text-violin",
    border: "border-violin",
    buttonShadow: "shadow-[0_4px_0_var(--color-violin-dark)]",
  },
};

export const INSTRUMENT_KEYS = Object.keys(INSTRUMENTS) as Instrument[];
