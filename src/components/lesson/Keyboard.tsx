"use client";

/**
 * One octave of piano keys as an interactive SVG placeholder.
 * Key indexes: 0=C 1=C# 2=D 3=D# 4=E 5=F 6=F# 7=G 8=G# 9=A 10=A# 11=B.
 */

const WHITE_KEYS = [0, 2, 4, 5, 7, 9, 11];
// black key index → which white-key boundary it sits on (1 = between C and D)
const BLACK_KEYS: [number, number][] = [
  [1, 1],
  [3, 2],
  [6, 4],
  [8, 5],
  [10, 6],
];

const W = 46; // white key width
const H = 150; // white key height
const BW = 28; // black key width
const BH = 92; // black key height

export interface KeyboardProps {
  selectedKey: number | null;
  onSelect: (key: number) => void;
  /** render-only mode for feedback states */
  disabled?: boolean;
  /** key to flash as correct/wrong after checking */
  markKey?: number | null;
  markColor?: "correct" | "wrong";
}

export default function Keyboard({
  selectedKey,
  onSelect,
  disabled,
  markKey = null,
  markColor,
}: KeyboardProps) {
  const fillFor = (key: number, base: string) => {
    if (markKey === key)
      return markColor === "wrong" ? "var(--color-heart)" : "var(--color-guitar)";
    if (selectedKey === key) return "var(--color-piano)";
    return base;
  };

  return (
    <svg
      viewBox={`0 0 ${W * 7} ${H}`}
      className="w-full max-w-sm touch-manipulation select-none"
      role="group"
      aria-label="Piano keyboard"
    >
      {WHITE_KEYS.map((key, i) => (
        <rect
          key={key}
          x={i * W + 1}
          y={1}
          width={W - 2}
          height={H - 2}
          rx={6}
          fill={fillFor(key, "#ffffff")}
          stroke="var(--color-line)"
          strokeWidth={2}
          className={disabled ? "" : "cursor-pointer"}
          onClick={() => !disabled && onSelect(key)}
        />
      ))}
      {BLACK_KEYS.map(([key, boundary]) => (
        <rect
          key={key}
          x={boundary * W - BW / 2}
          y={0}
          width={BW}
          height={BH}
          rx={4}
          fill={fillFor(key, "#3c3c3c")}
          stroke="#2a2a2a"
          strokeWidth={1}
          className={disabled ? "" : "cursor-pointer"}
          onClick={() => !disabled && onSelect(key)}
        />
      ))}
    </svg>
  );
}
