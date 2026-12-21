/** Each word with the position of its first letter in the whole text, so the entrance runs letter by letter. */
export function splitWords(text: string) {
  const words = text.split(" ");
  return words.map((word, w) => ({ word, start: words.slice(0, w).join(" ").length + (w > 0 ? 1 : 0) }));
}

/** A letter's weight at `distance` from the cursor: `peak` right under it, easing to `rest` at `reach`. */
export function weightAt(distance: number, reach: number, rest: number, peak: number) {
  const near = Math.max(0, 1 - distance / reach);
  return rest + (peak - rest) * near * near * (3 - 2 * near);
}
