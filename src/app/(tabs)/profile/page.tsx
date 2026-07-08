"use client";

import Link from "next/link";
import { Flame, Heart, Star, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import { useProgress } from "@/components/providers/ProgressProvider";
import { INSTRUMENTS } from "@/lib/instruments";
import { getLessonSequence } from "@/lib/curriculum";

export default function ProfilePage() {
  const { progress, resetProgress } = useProgress();
  const instrument = progress.instrument;
  if (!instrument) return null;

  const theme = INSTRUMENTS[instrument];
  const total = getLessonSequence(instrument).length;
  const done = getLessonSequence(instrument).filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;

  const stats = [
    { icon: Flame, label: "Day streak", value: progress.streak, color: "text-streak" },
    { icon: Zap, label: "Total XP", value: progress.xp, color: "text-gold" },
    { icon: Heart, label: "Hearts", value: progress.hearts, color: "text-heart" },
    { icon: Star, label: "Lessons done", value: `${done}/${total}`, color: theme.text },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-2 py-4 text-center">
        <span
          className={`flex h-24 w-24 items-center justify-center rounded-full ${theme.bgSoft} text-5xl`}
        >
          {theme.emoji}
        </span>
        <h1 className="text-2xl font-black">{theme.name} Learner</h1>
        <p className="text-sm font-semibold text-muted">{theme.tagline}</p>
      </div>

      <section>
        <h2 className="mb-2 text-lg font-black">Statistics</h2>
        <div className="grid grid-cols-2 gap-3">
          {stats.map(({ icon: Icon, label, value, color }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-2xl border-2 border-line p-3"
            >
              <Icon size={26} className={color} fill="currentColor" strokeWidth={0} />
              <span>
                <span className="block text-lg font-black leading-tight">{value}</span>
                <span className="block text-xs font-bold text-muted">{label}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <Link href="/onboarding" className="block">
          <Button variant={instrument} fullWidth>
            Switch instrument
          </Button>
        </Link>
        <Button variant="ghost" fullWidth onClick={resetProgress}>
          Reset progress
        </Button>
      </section>
    </div>
  );
}
