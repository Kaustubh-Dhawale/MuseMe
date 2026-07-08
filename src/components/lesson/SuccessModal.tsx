"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Flame, Zap } from "lucide-react";
import Button from "@/components/ui/Button";

const CONFETTI_COLORS = [
  "var(--color-piano)",
  "var(--color-guitar)",
  "var(--color-violin)",
  "var(--color-gold)",
  "var(--color-streak)",
];

interface ConfettiPiece {
  x: number; // vw
  delay: number;
  duration: number;
  rotate: number;
  color: string;
  size: number;
}

function makeConfetti(count: number): ConfettiPiece[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * 100,
    delay: Math.random() * 0.6,
    duration: 2 + Math.random() * 1.5,
    rotate: (Math.random() - 0.5) * 720,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: 8 + Math.random() * 8,
  }));
}

export interface SuccessModalProps {
  xp: number;
  streak: number;
  onContinue: () => void;
}

export default function SuccessModal({ xp, streak, onContinue }: SuccessModalProps) {
  const confetti = useMemo(() => makeConfetti(36), []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-white/95 px-6"
      role="dialog"
      aria-label="Lesson complete"
    >
      {confetti.map((piece, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute top-0 rounded-sm"
          style={{
            left: `${piece.x}vw`,
            width: piece.size,
            height: piece.size * 0.6,
            backgroundColor: piece.color,
          }}
          initial={{ y: -30, rotate: 0, opacity: 1 }}
          animate={{ y: "110vh", rotate: piece.rotate, opacity: [1, 1, 0.7] }}
          transition={{
            delay: piece.delay,
            duration: piece.duration,
            ease: "easeIn",
            repeat: Infinity,
          }}
        />
      ))}

      <motion.div
        initial={{ scale: 0.5, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
        className="flex w-full max-w-sm flex-col items-center gap-5 text-center"
      >
        <motion.span
          className="text-7xl"
          animate={{ rotate: [0, -8, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          aria-hidden
        >
          🎉
        </motion.span>
        <h1 className="text-3xl font-black">Lesson complete!</h1>

        <div className="flex w-full gap-3">
          <div className="flex flex-1 flex-col items-center rounded-2xl border-2 border-gold bg-gold/10 p-3">
            <Zap size={26} className="text-gold" fill="currentColor" strokeWidth={0} />
            <span className="text-xl font-black">+{xp} XP</span>
            <span className="text-xs font-bold text-muted">Earned</span>
          </div>
          <div className="flex flex-1 flex-col items-center rounded-2xl border-2 border-streak bg-streak/10 p-3">
            <Flame size={26} className="text-streak" fill="currentColor" strokeWidth={0} />
            <span className="text-xl font-black">{streak}</span>
            <span className="text-xs font-bold text-muted">Day streak</span>
          </div>
        </div>

        <Button variant="primary" fullWidth onClick={onContinue}>
          Continue
        </Button>
      </motion.div>
    </motion.div>
  );
}
