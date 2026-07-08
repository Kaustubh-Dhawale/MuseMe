"use client";

import { motion } from "framer-motion";
import type { MultipleChoiceExercise } from "@/lib/types";
import VisualPlaceholder from "./VisualPlaceholder";

export interface MultipleChoiceProps {
  exercise: MultipleChoiceExercise;
  selectedId: string | null;
  onSelect: (id: string) => void;
  /** idle while answering; correct/wrong after checking */
  status: "idle" | "correct" | "wrong";
}

export default function MultipleChoice({
  exercise,
  selectedId,
  onSelect,
  status,
}: MultipleChoiceProps) {
  const checked = status !== "idle";

  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-xl font-black">{exercise.prompt}</h2>

      <div className="grid grid-cols-3 gap-3">
        {exercise.options.map((option) => {
          const isSelected = selectedId === option.id;
          const isCorrect = option.id === exercise.correctId;

          let border = "border-line bg-white";
          if (checked && isCorrect) border = "border-guitar bg-guitar-soft";
          else if (checked && isSelected && !isCorrect)
            border = "border-heart bg-violin-soft";
          else if (isSelected) border = "border-piano bg-piano-soft";

          return (
            <motion.button
              key={option.id}
              whileTap={checked ? undefined : { scale: 0.95 }}
              disabled={checked}
              onClick={() => onSelect(option.id)}
              className={`flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 p-3 shadow-[0_3px_0_var(--color-line)] transition-colors disabled:cursor-default ${border}`}
            >
              {option.visual && <VisualPlaceholder visual={option.visual} />}
              <span className="text-center text-sm font-extrabold leading-tight">
                {option.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
