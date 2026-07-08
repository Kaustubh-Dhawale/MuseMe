export type Instrument = "piano" | "guitar" | "violin";

/* ------------------------------------------------------------------ */
/* Visuals — small serializable descriptors rendered as placeholder    */
/* SVGs (swap for real artwork in /public later).                      */
/* ------------------------------------------------------------------ */

export type Visual =
  /** A big note/symbol glyph, e.g. "♩", "G", "𝄞" */
  | { kind: "glyph"; glyph: string }
  /** One octave of piano keys with highlighted white/black key indexes (0=C … 11=B) */
  | { kind: "keys"; highlighted: number[] }
  /** A fretboard diagram: dots as [stringIndex (0=lowest pitch), fret] pairs */
  | { kind: "frets"; strings: number; dots: [number, number][] };

/* ------------------------------------------------------------------ */
/* Exercises                                                           */
/* ------------------------------------------------------------------ */

export interface ExerciseOption {
  id: string;
  label: string;
  visual?: Visual;
}

export interface MultipleChoiceExercise {
  type: "multiple-choice";
  id: string;
  prompt: string;
  options: ExerciseOption[];
  correctId: string;
}

/** Tap the right spot on a keyboard or fretboard to match the prompted note. */
export interface TapMatchExercise {
  type: "tap-match";
  id: string;
  prompt: string;
  note: string;
  board:
    | { kind: "keyboard"; targetKey: number } // 0=C … 11=B in the shown octave
    | { kind: "fretboard"; strings: number; frets: number; targetString: number; targetFret: number };
}

export type Exercise = MultipleChoiceExercise | TapMatchExercise;

/* ------------------------------------------------------------------ */
/* Curriculum                                                          */
/* ------------------------------------------------------------------ */

export interface Lesson {
  id: string;
  title: string;
  xp: number;
  exercises: Exercise[];
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Curriculum {
  instrument: Instrument;
  units: Unit[];
}

/* ------------------------------------------------------------------ */
/* Progress                                                            */
/* ------------------------------------------------------------------ */

export interface UserProgress {
  instrument: Instrument | null;
  xp: number;
  streak: number;
  hearts: number;
  /** ISO date (YYYY-MM-DD) of the last completed lesson, drives the streak */
  lastActiveDate: string | null;
  /** Completed lesson ids (lesson ids are unique across instruments) */
  completedLessons: string[];
}

export const MAX_HEARTS = 5;

export const DEFAULT_PROGRESS: UserProgress = {
  instrument: null,
  xp: 0,
  streak: 0,
  hearts: MAX_HEARTS,
  lastActiveDate: null,
  completedLessons: [],
};
