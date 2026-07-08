"use client";

import type { Visual } from "@/lib/types";

/**
 * Renders the small serializable visual descriptors from the curriculum
 * as placeholder graphics (swap for real artwork in /public later).
 */
export default function VisualPlaceholder({ visual }: { visual: Visual }) {
  switch (visual.kind) {
    case "glyph":
      return (
        <span className="text-4xl leading-none" aria-hidden>
          {visual.glyph}
        </span>
      );
    case "keys":
      return <MiniKeys highlighted={visual.highlighted} />;
    case "frets":
      return <MiniChord strings={visual.strings} dots={visual.dots} />;
  }
}

const WHITE_KEYS = [0, 2, 4, 5, 7, 9, 11];
const BLACK_KEYS: [number, number][] = [
  [1, 1],
  [3, 2],
  [6, 4],
  [8, 5],
  [10, 6],
];

function MiniKeys({ highlighted }: { highlighted: number[] }) {
  const w = 16;
  const h = 52;
  return (
    <svg viewBox={`0 0 ${w * 7} ${h}`} className="h-14 w-auto" aria-hidden>
      {WHITE_KEYS.map((key, i) => (
        <rect
          key={key}
          x={i * w + 0.5}
          y={0.5}
          width={w - 1}
          height={h - 1}
          rx={2}
          fill={highlighted.includes(key) ? "var(--color-piano)" : "#fff"}
          stroke="var(--color-line)"
        />
      ))}
      {BLACK_KEYS.map(([key, boundary]) => (
        <rect
          key={key}
          x={boundary * w - 5}
          y={0}
          width={10}
          height={h * 0.6}
          rx={1.5}
          fill={highlighted.includes(key) ? "var(--color-piano)" : "#3c3c3c"}
        />
      ))}
    </svg>
  );
}

/** Vertical chord-chart style diagram: strings are vertical lines. */
function MiniChord({ strings, dots }: { strings: number; dots: [number, number][] }) {
  const cell = 14;
  const fretsShown = 4;
  const width = (strings - 1) * cell + 8;
  const height = fretsShown * cell + 10;
  const stringX = (s: number) => 4 + s * cell; // 0 = lowest pitch, leftmost
  const fretY = (f: number) => 6 + (f - 0.5) * cell;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-16 w-auto" aria-hidden>
      {/* nut */}
      <rect x={3} y={3} width={width - 6} height={3} fill="#3c3c3c" />
      {/* frets */}
      {Array.from({ length: fretsShown }, (_, i) => (
        <line
          key={i}
          x1={4}
          y1={6 + (i + 1) * cell}
          x2={width - 4}
          y2={6 + (i + 1) * cell}
          stroke="var(--color-line)"
          strokeWidth={1.5}
        />
      ))}
      {/* strings */}
      {Array.from({ length: strings }, (_, s) => (
        <line
          key={s}
          x1={stringX(s)}
          y1={4}
          x2={stringX(s)}
          y2={height - 2}
          stroke="#8a8a8a"
          strokeWidth={1}
        />
      ))}
      {/* finger dots */}
      {dots.map(([s, f], i) => (
        <circle key={i} cx={stringX(s)} cy={fretY(f)} r={5} fill="var(--color-ink)" />
      ))}
    </svg>
  );
}
