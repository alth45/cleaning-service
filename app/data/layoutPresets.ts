/* ══════════════════════════════════════════════════════════
   Layout Presets & Shuffle Utility for Gallery
   ══════════════════════════════════════════════════════════ */

export interface Span {
  col: string;
  row: string;
}

export interface LayoutPreset {
  name: string;
  cols: string; // CSS grid-template-columns value
  spans: Span[];
}

export const layoutPresets: LayoutPreset[] = [
  {
    name: "masonry-a",
    cols: "repeat(4, 1fr)",
    spans: [
      { col: "span 1", row: "span 2" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 2" },
      { col: "span 2", row: "span 1" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 2" },
    ],
  },
  {
    name: "masonry-b",
    cols: "repeat(4, 1fr)",
    spans: [
      { col: "span 2", row: "span 2" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 2" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 1" },
    ],
  },
  {
    name: "masonry-c",
    cols: "repeat(3, 1fr)",
    spans: [
      { col: "span 1", row: "span 2" },
      { col: "span 2", row: "span 1" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 2" },
      { col: "span 1", row: "span 1" },
      { col: "span 2", row: "span 1" },
      { col: "span 1", row: "span 1" },
    ],
  },
  {
    name: "masonry-d",
    cols: "repeat(4, 1fr)",
    spans: [
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 2" },
      { col: "span 2", row: "span 1" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 2" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 1" },
      { col: "span 1", row: "span 2" },
    ],
  },
];

/**
 * Fisher-Yates shuffle that returns a new array.
 */
export function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}