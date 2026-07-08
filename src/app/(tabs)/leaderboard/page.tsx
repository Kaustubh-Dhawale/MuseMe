"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { useProgress } from "@/components/providers/ProgressProvider";

/** Mock rivals for the MVP — a real backend can replace this later. */
const RIVALS = [
  { name: "Melody Mia", emoji: "🦊", xp: 145 },
  { name: "Chord Charlie", emoji: "🐻", xp: 120 },
  { name: "Tempo Tara", emoji: "🐸", xp: 95 },
  { name: "Riff Ravi", emoji: "🦉", xp: 70 },
  { name: "Staccato Sam", emoji: "🐢", xp: 40 },
  { name: "Largo Lou", emoji: "🦥", xp: 15 },
];

const MEDALS = ["🥇", "🥈", "🥉"];

export default function LeaderboardPage() {
  const { progress } = useProgress();

  const rows = [...RIVALS, { name: "You", emoji: "⭐", xp: progress.xp }].sort(
    (a, b) => b.xp - a.xp
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-center gap-1 py-2 text-center">
        <Trophy size={40} className="text-gold" fill="currentColor" strokeWidth={0} />
        <h1 className="text-2xl font-black">Bronze League</h1>
        <p className="text-sm font-semibold text-muted">
          Earn XP from lessons to climb the ranks
        </p>
      </div>

      <ol className="flex flex-col gap-2">
        {rows.map((row, i) => {
          const isYou = row.name === "You";
          return (
            <motion.li
              key={row.name}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-3 rounded-2xl border-2 p-3 ${
                isYou ? "border-piano bg-piano-soft" : "border-line bg-white"
              }`}
            >
              <span className="w-7 text-center text-sm font-black text-muted">
                {MEDALS[i] ?? i + 1}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-line text-xl">
                {row.emoji}
              </span>
              <span className={`flex-1 font-extrabold ${isYou ? "text-piano" : ""}`}>
                {row.name}
              </span>
              <span className="text-sm font-black text-muted">{row.xp} XP</span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
