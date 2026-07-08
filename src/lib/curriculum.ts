import type { Curriculum, Instrument, Lesson, Unit } from "./types";

/**
 * MVP curriculum for all three instruments. Visuals are lightweight
 * descriptors rendered as placeholder SVGs — swap in real artwork later.
 *
 * Keyboard key indexes: 0=C 1=C# 2=D 3=D# 4=E 5=F 6=F# 7=G 8=G# 9=A 10=A# 11=B
 * Fretboard strings are indexed from the lowest pitch (guitar: 0=E … 5=e,
 * violin: 0=G 1=D 2=A 3=E).
 */

const piano: Unit[] = [
  {
    id: "piano-u1",
    title: "Unit 1: The Basics",
    description: "Find your way around the keys",
    lessons: [
      {
        id: "piano-u1-l1",
        title: "Meet the Keys",
        xp: 10,
        exercises: [
          {
            type: "multiple-choice",
            id: "piano-u1-l1-e1",
            prompt: "How many keys does a full-size piano have?",
            options: [
              { id: "a", label: "88", visual: { kind: "glyph", glyph: "🎹" } },
              { id: "b", label: "61", visual: { kind: "glyph", glyph: "🎛️" } },
              { id: "c", label: "100", visual: { kind: "glyph", glyph: "💯" } },
            ],
            correctId: "a",
          },
          {
            type: "multiple-choice",
            id: "piano-u1-l1-e2",
            prompt: "Which keys are the black keys?",
            options: [
              { id: "a", label: "Sharps & flats", visual: { kind: "glyph", glyph: "♯♭" } },
              { id: "b", label: "Loud notes", visual: { kind: "glyph", glyph: "🔊" } },
              { id: "c", label: "Broken keys", visual: { kind: "glyph", glyph: "🚫" } },
            ],
            correctId: "a",
          },
          {
            type: "tap-match",
            id: "piano-u1-l1-e3",
            prompt: "C sits just left of the two black keys. Tap C!",
            note: "C4",
            board: { kind: "keyboard", targetKey: 0 },
          },
        ],
      },
      {
        id: "piano-u1-l2",
        title: "White Keys",
        xp: 10,
        exercises: [
          {
            type: "multiple-choice",
            id: "piano-u1-l2-e1",
            prompt: "Which of these shows the key D?",
            options: [
              { id: "a", label: "D", visual: { kind: "keys", highlighted: [2] } },
              { id: "b", label: "F", visual: { kind: "keys", highlighted: [5] } },
              { id: "c", label: "B", visual: { kind: "keys", highlighted: [11] } },
            ],
            correctId: "a",
          },
          {
            type: "tap-match",
            id: "piano-u1-l2-e2",
            prompt: "E is the white key right of D. Tap E!",
            note: "E4",
            board: { kind: "keyboard", targetKey: 4 },
          },
          {
            type: "tap-match",
            id: "piano-u1-l2-e3",
            prompt: "G sits between the group of three black keys. Tap G!",
            note: "G4",
            board: { kind: "keyboard", targetKey: 7 },
          },
        ],
      },
      {
        id: "piano-u1-l3",
        title: "Black Keys",
        xp: 15,
        exercises: [
          {
            type: "multiple-choice",
            id: "piano-u1-l3-e1",
            prompt: "Which of these shows C sharp (C♯)?",
            options: [
              { id: "a", label: "C♯", visual: { kind: "keys", highlighted: [1] } },
              { id: "b", label: "F♯", visual: { kind: "keys", highlighted: [6] } },
              { id: "c", label: "A♯", visual: { kind: "keys", highlighted: [10] } },
            ],
            correctId: "a",
          },
          {
            type: "tap-match",
            id: "piano-u1-l3-e2",
            prompt: "Tap F sharp (F♯) — the first of the three black keys",
            note: "F#4",
            board: { kind: "keyboard", targetKey: 6 },
          },
          {
            type: "multiple-choice",
            id: "piano-u1-l3-e3",
            prompt: "C♯ can also be called…",
            options: [
              { id: "a", label: "D flat (D♭)", visual: { kind: "glyph", glyph: "D♭" } },
              { id: "b", label: "B flat (B♭)", visual: { kind: "glyph", glyph: "B♭" } },
              { id: "c", label: "C flat (C♭)", visual: { kind: "glyph", glyph: "C♭" } },
            ],
            correctId: "a",
          },
        ],
      },
    ],
  },
  {
    id: "piano-u2",
    title: "Unit 2: Reading Notes",
    description: "Turn dots on lines into music",
    lessons: [
      {
        id: "piano-u2-l1",
        title: "The Staff",
        xp: 15,
        exercises: [
          {
            type: "multiple-choice",
            id: "piano-u2-l1-e1",
            prompt: "How many lines does a musical staff have?",
            options: [
              { id: "a", label: "5", visual: { kind: "glyph", glyph: "𝄚" } },
              { id: "b", label: "4", visual: { kind: "glyph", glyph: "4" } },
              { id: "c", label: "6", visual: { kind: "glyph", glyph: "6" } },
            ],
            correctId: "a",
          },
          {
            type: "multiple-choice",
            id: "piano-u2-l1-e2",
            prompt: "Which symbol is the treble clef?",
            options: [
              { id: "a", label: "Treble clef", visual: { kind: "glyph", glyph: "𝄞" } },
              { id: "b", label: "Bass clef", visual: { kind: "glyph", glyph: "𝄢" } },
              { id: "c", label: "Sharp", visual: { kind: "glyph", glyph: "♯" } },
            ],
            correctId: "a",
          },
        ],
      },
      {
        id: "piano-u2-l2",
        title: "Middle C",
        xp: 15,
        exercises: [
          {
            type: "multiple-choice",
            id: "piano-u2-l2-e1",
            prompt: "Middle C is also known as…",
            options: [
              { id: "a", label: "C4", visual: { kind: "glyph", glyph: "C4" } },
              { id: "b", label: "C1", visual: { kind: "glyph", glyph: "C1" } },
              { id: "c", label: "C8", visual: { kind: "glyph", glyph: "C8" } },
            ],
            correctId: "a",
          },
          {
            type: "tap-match",
            id: "piano-u2-l2-e2",
            prompt: "Tap middle C on the keyboard",
            note: "C4",
            board: { kind: "keyboard", targetKey: 0 },
          },
          {
            type: "tap-match",
            id: "piano-u2-l2-e3",
            prompt: "The note A sits between the last two black keys. Tap A!",
            note: "A4",
            board: { kind: "keyboard", targetKey: 9 },
          },
        ],
      },
    ],
  },
];

const guitar: Unit[] = [
  {
    id: "guitar-u1",
    title: "Unit 1: The Basics",
    description: "Strings, frets, and your first notes",
    lessons: [
      {
        id: "guitar-u1-l1",
        title: "Know Your Guitar",
        xp: 10,
        exercises: [
          {
            type: "multiple-choice",
            id: "guitar-u1-l1-e1",
            prompt: "How many strings does a standard guitar have?",
            options: [
              { id: "a", label: "6", visual: { kind: "glyph", glyph: "🎸" } },
              { id: "b", label: "4", visual: { kind: "glyph", glyph: "4" } },
              { id: "c", label: "8", visual: { kind: "glyph", glyph: "8" } },
            ],
            correctId: "a",
          },
          {
            type: "multiple-choice",
            id: "guitar-u1-l1-e2",
            prompt: "The metal bars along the neck are called…",
            options: [
              { id: "a", label: "Frets", visual: { kind: "glyph", glyph: "🪜" } },
              { id: "b", label: "Bridges", visual: { kind: "glyph", glyph: "🌉" } },
              { id: "c", label: "Capos", visual: { kind: "glyph", glyph: "🗜️" } },
            ],
            correctId: "a",
          },
        ],
      },
      {
        id: "guitar-u1-l2",
        title: "String Names",
        xp: 10,
        exercises: [
          {
            type: "multiple-choice",
            id: "guitar-u1-l2-e1",
            prompt: "From lowest to highest, the open strings are…",
            options: [
              { id: "a", label: "E A D G B E", visual: { kind: "glyph", glyph: "🐘" } },
              { id: "b", label: "A B C D E F", visual: { kind: "glyph", glyph: "🔤" } },
              { id: "c", label: "E B G D A E", visual: { kind: "glyph", glyph: "🔁" } },
            ],
            correctId: "a",
          },
          {
            type: "tap-match",
            id: "guitar-u1-l2-e2",
            prompt: "Tap the open A string (2nd thickest, no fret)",
            note: "A2",
            board: { kind: "fretboard", strings: 6, frets: 5, targetString: 1, targetFret: 0 },
          },
        ],
      },
      {
        id: "guitar-u1-l3",
        title: "First Frets",
        xp: 15,
        exercises: [
          {
            type: "tap-match",
            id: "guitar-u1-l3-e1",
            prompt: "Tap A on the low E string (5th fret)",
            note: "A2",
            board: { kind: "fretboard", strings: 6, frets: 5, targetString: 0, targetFret: 5 },
          },
          {
            type: "tap-match",
            id: "guitar-u1-l3-e2",
            prompt: "Tap C on the A string (3rd fret)",
            note: "C3",
            board: { kind: "fretboard", strings: 6, frets: 5, targetString: 1, targetFret: 3 },
          },
        ],
      },
    ],
  },
  {
    id: "guitar-u2",
    title: "Unit 2: First Chords",
    description: "Your first chord shapes",
    lessons: [
      {
        id: "guitar-u2-l1",
        title: "E minor & A minor",
        xp: 15,
        exercises: [
          {
            type: "multiple-choice",
            id: "guitar-u2-l1-e1",
            prompt: "Which of these is an E minor chord?",
            options: [
              {
                id: "a",
                label: "E minor",
                visual: { kind: "frets", strings: 6, dots: [[1, 2], [2, 2]] },
              },
              {
                id: "b",
                label: "A minor",
                visual: { kind: "frets", strings: 6, dots: [[2, 2], [3, 2], [4, 1]] },
              },
              {
                id: "c",
                label: "D major",
                visual: { kind: "frets", strings: 6, dots: [[3, 2], [4, 3], [5, 2]] },
              },
            ],
            correctId: "a",
          },
          {
            type: "multiple-choice",
            id: "guitar-u2-l1-e2",
            prompt: "How many fingers does E minor need?",
            options: [
              { id: "a", label: "2", visual: { kind: "glyph", glyph: "✌️" } },
              { id: "b", label: "4", visual: { kind: "glyph", glyph: "🖖" } },
              { id: "c", label: "1", visual: { kind: "glyph", glyph: "☝️" } },
            ],
            correctId: "a",
          },
        ],
      },
      {
        id: "guitar-u2-l2",
        title: "G Major",
        xp: 15,
        exercises: [
          {
            type: "multiple-choice",
            id: "guitar-u2-l2-e1",
            prompt: "Which of these is a G chord?",
            options: [
              {
                id: "a",
                label: "G major",
                visual: { kind: "frets", strings: 6, dots: [[0, 3], [1, 2], [5, 3]] },
              },
              {
                id: "b",
                label: "C major",
                visual: { kind: "frets", strings: 6, dots: [[1, 3], [2, 2], [4, 1]] },
              },
              {
                id: "c",
                label: "E minor",
                visual: { kind: "frets", strings: 6, dots: [[1, 2], [2, 2]] },
              },
            ],
            correctId: "a",
          },
          {
            type: "tap-match",
            id: "guitar-u2-l2-e2",
            prompt: "The G chord's root: tap G on the low E string (3rd fret)",
            note: "G2",
            board: { kind: "fretboard", strings: 6, frets: 5, targetString: 0, targetFret: 3 },
          },
        ],
      },
    ],
  },
];

const violin: Unit[] = [
  {
    id: "violin-u1",
    title: "Unit 1: The Basics",
    description: "Strings, bow, and posture",
    lessons: [
      {
        id: "violin-u1-l1",
        title: "Meet the Violin",
        xp: 10,
        exercises: [
          {
            type: "multiple-choice",
            id: "violin-u1-l1-e1",
            prompt: "How many strings does a violin have?",
            options: [
              { id: "a", label: "4", visual: { kind: "glyph", glyph: "🎻" } },
              { id: "b", label: "6", visual: { kind: "glyph", glyph: "6" } },
              { id: "c", label: "5", visual: { kind: "glyph", glyph: "5" } },
            ],
            correctId: "a",
          },
          {
            type: "multiple-choice",
            id: "violin-u1-l1-e2",
            prompt: "From lowest to highest, the violin strings are…",
            options: [
              { id: "a", label: "G D A E", visual: { kind: "glyph", glyph: "🎼" } },
              { id: "b", label: "E A D G", visual: { kind: "glyph", glyph: "🔁" } },
              { id: "c", label: "C G D A", visual: { kind: "glyph", glyph: "🎻" } },
            ],
            correctId: "a",
          },
        ],
      },
      {
        id: "violin-u1-l2",
        title: "Open Strings",
        xp: 10,
        exercises: [
          {
            type: "tap-match",
            id: "violin-u1-l2-e1",
            prompt: "Tap the open A string (3rd from the lowest)",
            note: "A4",
            board: { kind: "fretboard", strings: 4, frets: 4, targetString: 2, targetFret: 0 },
          },
          {
            type: "tap-match",
            id: "violin-u1-l2-e2",
            prompt: "Tap the open D string (2nd from the lowest)",
            note: "D4",
            board: { kind: "fretboard", strings: 4, frets: 4, targetString: 1, targetFret: 0 },
          },
        ],
      },
      {
        id: "violin-u1-l3",
        title: "Bow Basics",
        xp: 15,
        exercises: [
          {
            type: "multiple-choice",
            id: "violin-u1-l3-e1",
            prompt: "The bow hair is traditionally made from…",
            options: [
              { id: "a", label: "Horsehair", visual: { kind: "glyph", glyph: "🐴" } },
              { id: "b", label: "Nylon rope", visual: { kind: "glyph", glyph: "🪢" } },
              { id: "c", label: "Steel wire", visual: { kind: "glyph", glyph: "🔩" } },
            ],
            correctId: "a",
          },
          {
            type: "multiple-choice",
            id: "violin-u1-l3-e2",
            prompt: "What do you rub on bow hair for grip?",
            options: [
              { id: "a", label: "Rosin", visual: { kind: "glyph", glyph: "🟡" } },
              { id: "b", label: "Wax", visual: { kind: "glyph", glyph: "🕯️" } },
              { id: "c", label: "Oil", visual: { kind: "glyph", glyph: "🛢️" } },
            ],
            correctId: "a",
          },
        ],
      },
    ],
  },
  {
    id: "violin-u2",
    title: "Unit 2: Reading Notes",
    description: "First notes on the A string",
    lessons: [
      {
        id: "violin-u2-l1",
        title: "The Staff",
        xp: 15,
        exercises: [
          {
            type: "multiple-choice",
            id: "violin-u2-l1-e1",
            prompt: "Violin music is written in which clef?",
            options: [
              { id: "a", label: "Treble clef", visual: { kind: "glyph", glyph: "𝄞" } },
              { id: "b", label: "Bass clef", visual: { kind: "glyph", glyph: "𝄢" } },
              { id: "c", label: "Alto clef", visual: { kind: "glyph", glyph: "𝄡" } },
            ],
            correctId: "a",
          },
        ],
      },
      {
        id: "violin-u2-l2",
        title: "Notes on the A String",
        xp: 15,
        exercises: [
          {
            type: "tap-match",
            id: "violin-u2-l2-e1",
            prompt: "B is the 1st finger on the A string. Tap B!",
            note: "B4",
            board: { kind: "fretboard", strings: 4, frets: 4, targetString: 2, targetFret: 1 },
          },
          {
            type: "tap-match",
            id: "violin-u2-l2-e2",
            prompt: "C♯ is the 2nd finger on the A string. Tap C♯!",
            note: "C#5",
            board: { kind: "fretboard", strings: 4, frets: 4, targetString: 2, targetFret: 2 },
          },
        ],
      },
    ],
  },
];

export const CURRICULA: Record<Instrument, Curriculum> = {
  piano: { instrument: "piano", units: piano },
  guitar: { instrument: "guitar", units: guitar },
  violin: { instrument: "violin", units: violin },
};

export function getCurriculum(instrument: Instrument): Curriculum {
  return CURRICULA[instrument];
}

/** Flat, ordered list of lessons for an instrument (unlock order). */
export function getLessonSequence(instrument: Instrument): Lesson[] {
  return CURRICULA[instrument].units.flatMap((u) => u.lessons);
}

export function findLesson(lessonId: string): { lesson: Lesson; instrument: Instrument } | null {
  for (const instrument of Object.keys(CURRICULA) as Instrument[]) {
    for (const unit of CURRICULA[instrument].units) {
      const lesson = unit.lessons.find((l) => l.id === lessonId);
      if (lesson) return { lesson, instrument };
    }
  }
  return null;
}

/** A lesson is unlocked when every lesson before it (in unit order) is done. */
export function isLessonUnlocked(
  instrument: Instrument,
  lessonId: string,
  completed: string[]
): boolean {
  const sequence = getLessonSequence(instrument);
  const index = sequence.findIndex((l) => l.id === lessonId);
  if (index === -1) return false;
  return sequence.slice(0, index).every((l) => completed.includes(l.id));
}
