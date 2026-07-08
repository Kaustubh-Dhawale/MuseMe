"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getCurriculum, isLessonUnlocked } from "@/lib/curriculum";
import { useProgress } from "@/components/providers/ProgressProvider";
import LessonNode, { type NodeState } from "@/components/path/LessonNode";
import UnitBanner from "@/components/path/UnitBanner";

/** Winding left-right pattern for the path, like Duolingo's tree. */
const OFFSETS = [0, -60, -90, -60, 0, 60, 90, 60];

export default function PathPage() {
  const router = useRouter();
  const { progress } = useProgress();
  const instrument = progress.instrument;
  if (!instrument) return null; // TabsLayout redirects to onboarding

  const curriculum = getCurriculum(instrument);
  // Global lesson index of each unit's first lesson, so the winding
  // offset pattern continues seamlessly across units.
  const unitStarts = curriculum.units.map((_, i) =>
    curriculum.units.slice(0, i).reduce((n, u) => n + u.lessons.length, 0)
  );

  return (
    <div className="flex flex-col gap-8">
      {curriculum.units.map((unit, unitIndex) => (
        <section key={unit.id} className="flex flex-col gap-6">
          <UnitBanner
            title={unit.title}
            description={unit.description}
            instrument={instrument}
          />

          <div className="flex flex-col items-center gap-7">
            {unit.lessons.map((lesson, lessonIndex) => {
              const offset =
                OFFSETS[(unitStarts[unitIndex] + lessonIndex) % OFFSETS.length];

              const completed = progress.completedLessons.includes(lesson.id);
              const unlocked = isLessonUnlocked(
                instrument,
                lesson.id,
                progress.completedLessons
              );

              // Only one lesson can be "active": the first uncompleted one,
              // since isLessonUnlocked requires all prior lessons done.
              const state: NodeState = completed
                ? "completed"
                : unlocked
                  ? "active"
                  : "locked";

              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <LessonNode
                    title={lesson.title}
                    state={state}
                    instrument={instrument}
                    offset={offset}
                    onClick={() => router.push(`/lesson/${lesson.id}`)}
                  />
                </motion.div>
              );
            })}
          </div>
        </section>
      ))}

      <p className="pb-4 text-center text-sm font-semibold text-muted">
        More units coming soon 🎶
      </p>
    </div>
  );
}
