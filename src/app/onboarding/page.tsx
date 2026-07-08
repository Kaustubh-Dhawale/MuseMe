"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Music } from "lucide-react";
import { INSTRUMENTS, INSTRUMENT_KEYS } from "@/lib/instruments";
import { useProgress } from "@/components/providers/ProgressProvider";
import type { Instrument } from "@/lib/types";

export default function OnboardingPage() {
  const router = useRouter();
  const { setInstrument } = useProgress();

  function choose(instrument: Instrument) {
    setInstrument(instrument);
    router.push("/");
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-10">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gold text-white shadow-[0_4px_0_var(--color-gold-dark)]"
      >
        <Music size={34} strokeWidth={2.5} />
      </motion.div>

      <h1 className="text-3xl font-black">MuseMe</h1>
      <p className="mt-2 mb-8 max-w-xs text-center font-semibold text-muted">
        Learn music the fun way — free, forever. What do you want to play?
      </p>

      <div className="flex w-full max-w-sm flex-col gap-4">
        {INSTRUMENT_KEYS.map((key, i) => {
          const theme = INSTRUMENTS[key];
          return (
            <motion.button
              key={key}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.12, type: "spring", stiffness: 300, damping: 22 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => choose(key)}
              className={`flex cursor-pointer items-center gap-4 rounded-3xl ${theme.bg} ${theme.buttonShadow} p-5 text-left text-white transition-all active:translate-y-1 active:shadow-none`}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/25 text-3xl">
                {theme.emoji}
              </span>
              <span>
                <span className="block text-xl font-black">{theme.name}</span>
                <span className="block text-sm font-semibold text-white/85">
                  {theme.tagline}
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>
    </main>
  );
}
