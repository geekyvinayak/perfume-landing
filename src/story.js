/* Shared timeline for the pinned scroll story.
   Values are scroll progress through the story section, 0 → 1. */

export const CHAPTERS = [
  { id: "intro",     label: "Mountain Ice",   range: [0, 0.16],    side: "left" },
  { id: "ascent",    label: "The Ascent",     range: [0.2, 0.36],  side: "right" },
  { id: "glacier",   label: "The Glacier",    range: [0.4, 0.56],  side: "left" },
  { id: "fireside",  label: "The Fireside",   range: [0.6, 0.76],  side: "right" },
  { id: "signature", label: "Your signature", range: [0.82, 1],    side: "center" },
];

/* Bottle sits opposite the text; it holds still while a chapter is read. */
export const BOTTLE_X = {
  at: [0, 0.16, 0.2, 0.36, 0.4, 0.56, 0.6, 0.76, 0.82, 1],
  x:  [1, 1,   -1,  -1,    1,   1,   -1,  -1,    0,    0],
};

/* Sky colour: ice at the top, warm amber by the fireside. */
export const BG = {
  at:     [0,         0.5,       0.62,      0.78,      0.9,       1],
  colors: ["#e8f3f6", "#e3eff2", "#f4e7d6", "#f2e0c9", "#e7f1f3", "#e7f1f3"],
};

/* How warm the mountains are (0 = ice, 1 = amber). */
export const WARMTH = { at: [0.5, 0.66, 0.8, 0.92], v: [0, 1, 1, 0] };

/** Piecewise-linear lookup, clamped at both ends. */
export function keyframe(p, at, values) {
  if (p <= at[0]) return values[0];
  for (let i = 1; i < at.length; i++) {
    if (p <= at[i]) {
      const t = (p - at[i - 1]) / (at[i] - at[i - 1] || 1);
      return values[i - 1] + (values[i] - values[i - 1]) * t;
    }
  }
  return values[values.length - 1];
}
