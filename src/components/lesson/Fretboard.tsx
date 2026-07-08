"use client";

/**
 * Interactive fretboard placeholder SVG. Strings run horizontally,
 * lowest pitch at the bottom (like facing your own guitar). Fret 0 is
 * the open string, left of the nut.
 */

const STRING_LABELS: Record<number, string[]> = {
  6: ["E", "A", "D", "G", "B", "e"],
  4: ["G", "D", "A", "E"],
};

export interface FretboardProps {
  strings: number;
  frets: number;
  selected: { string: number; fret: number } | null;
  onSelect: (pos: { string: number; fret: number }) => void;
  disabled?: boolean;
  mark?: { string: number; fret: number } | null;
  markColor?: "correct" | "wrong";
}

const CELL_W = 52;
const CELL_H = 40;
const OPEN_W = 44; // open-string zone left of the nut
const LABEL_W = 22;

export default function Fretboard({
  strings,
  frets,
  selected,
  onSelect,
  disabled,
  mark = null,
  markColor,
}: FretboardProps) {
  const labels = STRING_LABELS[strings] ?? Array.from({ length: strings }, (_, i) => `${i + 1}`);
  const width = LABEL_W + OPEN_W + frets * CELL_W;
  const height = strings * CELL_H;
  const nutX = LABEL_W + OPEN_W;

  // string index 0 (lowest pitch) drawn at the bottom
  const stringY = (s: number) => height - (s + 0.5) * CELL_H;
  const fretCX = (f: number) =>
    f === 0 ? LABEL_W + OPEN_W / 2 : nutX + (f - 0.5) * CELL_W;

  const dotFill = (s: number, f: number) => {
    if (mark && mark.string === s && mark.fret === f)
      return markColor === "wrong" ? "var(--color-heart)" : "var(--color-guitar)";
    if (selected && selected.string === s && selected.fret === f)
      return "var(--color-piano)";
    return "transparent";
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full max-w-sm touch-manipulation select-none"
      role="group"
      aria-label="Fretboard"
    >
      {/* fretboard wood */}
      <rect x={nutX} y={2} width={frets * CELL_W} height={height - 4} rx={8} fill="#f5e6cc" />
      {/* nut */}
      <rect x={nutX - 4} y={2} width={6} height={height - 4} rx={2} fill="#3c3c3c" />
      {/* fret wires */}
      {Array.from({ length: frets }, (_, i) => (
        <rect
          key={i}
          x={nutX + (i + 1) * CELL_W - 2}
          y={4}
          width={3}
          height={height - 8}
          fill="#c9b28a"
        />
      ))}
      {/* strings + labels */}
      {Array.from({ length: strings }, (_, s) => (
        <g key={s}>
          <text
            x={LABEL_W / 2}
            y={stringY(s) + 5}
            textAnchor="middle"
            fontSize={14}
            fontWeight={800}
            fill="var(--color-muted)"
          >
            {labels[s]}
          </text>
          <line
            x1={LABEL_W}
            y1={stringY(s)}
            x2={width}
            y2={stringY(s)}
            stroke="#8a8a8a"
            strokeWidth={1 + (strings - s) * 0.4}
          />
        </g>
      ))}
      {/* tap targets */}
      {Array.from({ length: strings }, (_, s) =>
        Array.from({ length: frets + 1 }, (_, f) => (
          <g
            key={`${s}-${f}`}
            className={disabled ? "" : "cursor-pointer"}
            onClick={() => !disabled && onSelect({ string: s, fret: f })}
          >
            {/* invisible generous hit area */}
            <rect
              x={fretCX(f) - CELL_W / 2}
              y={stringY(s) - CELL_H / 2}
              width={CELL_W}
              height={CELL_H}
              fill="transparent"
            />
            <circle
              cx={fretCX(f)}
              cy={stringY(s)}
              r={13}
              fill={dotFill(s, f)}
              stroke={
                (selected && selected.string === s && selected.fret === f) ||
                (mark && mark.string === s && mark.fret === f)
                  ? "rgba(0,0,0,0.15)"
                  : "transparent"
              }
              strokeWidth={2}
            />
          </g>
        ))
      )}
    </svg>
  );
}
