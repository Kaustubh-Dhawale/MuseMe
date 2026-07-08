"use client";

import type { TapMatchExercise } from "@/lib/types";
import Keyboard from "./Keyboard";
import Fretboard from "./Fretboard";

export type TapSelection =
  | { kind: "keyboard"; key: number }
  | { kind: "fretboard"; string: number; fret: number };

export interface TapMatchProps {
  exercise: TapMatchExercise;
  selection: TapSelection | null;
  onSelect: (selection: TapSelection) => void;
  status: "idle" | "correct" | "wrong";
}

export function isTapCorrect(
  exercise: TapMatchExercise,
  selection: TapSelection | null
): boolean {
  if (!selection) return false;
  const board = exercise.board;
  if (board.kind === "keyboard" && selection.kind === "keyboard")
    return selection.key === board.targetKey;
  if (board.kind === "fretboard" && selection.kind === "fretboard")
    return (
      selection.string === board.targetString && selection.fret === board.targetFret
    );
  return false;
}

export default function TapMatch({
  exercise,
  selection,
  onSelect,
  status,
}: TapMatchProps) {
  const checked = status !== "idle";
  const board = exercise.board;

  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-xl font-black">{exercise.prompt}</h2>

      <div className="flex items-center justify-center gap-2">
        <span className="rounded-2xl bg-gold px-4 py-2 text-lg font-black text-white shadow-[0_3px_0_var(--color-gold-dark)]">
          {exercise.note}
        </span>
        <span className="text-sm font-bold text-muted">← find this note</span>
      </div>

      <div className="flex justify-center rounded-3xl border-2 border-line p-4">
        {board.kind === "keyboard" ? (
          <Keyboard
            selectedKey={selection?.kind === "keyboard" ? selection.key : null}
            onSelect={(key) => onSelect({ kind: "keyboard", key })}
            disabled={checked}
            markKey={
              checked
                ? status === "correct"
                  ? board.targetKey
                  : selection?.kind === "keyboard"
                    ? selection.key
                    : null
                : null
            }
            markColor={status === "correct" ? "correct" : "wrong"}
          />
        ) : (
          <Fretboard
            strings={board.strings}
            frets={board.frets}
            selected={
              selection?.kind === "fretboard"
                ? { string: selection.string, fret: selection.fret }
                : null
            }
            onSelect={(pos) => onSelect({ kind: "fretboard", ...pos })}
            disabled={checked}
            mark={
              checked
                ? status === "correct"
                  ? { string: board.targetString, fret: board.targetFret }
                  : selection?.kind === "fretboard"
                    ? { string: selection.string, fret: selection.fret }
                    : null
                : null
            }
            markColor={status === "correct" ? "correct" : "wrong"}
          />
        )}
      </div>
    </div>
  );
}
