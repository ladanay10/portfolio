/** The sentence to build, and the words to build it from: one of them does not belong. */
export const ANSWER = ["I", "love", "coffee", "in", "the", "morning"] as const;
export const TILES = ["coffee", "in", "I", "morning", "tea", "love", "the"] as const;

export const TASK = "Put the words in order";
/** The sentence in Ukrainian, as the app's learners see it. */
export const PHRASE = "Я люблю каву вранці";

/** Milliseconds after which the demo places the first words itself, to show how; one word at each. */
export const INTRO_MS = [900, 1800] as const;

/** A word dropped this many pixels above or below the line still lands on it. */
export const DROP_SLACK = 20;

export const MESSAGES = {
  correct: "Correct, +10 points",
  wrong: "Not quite. Take a word back and try again.",
  open: "Tap a word or drag it to the line",
} as const;

/** A dragged word lifts above the others. */
export const LIFT = { scale: 1.08, zIndex: 5 } as const;

/** How the words move between the bank and the line. */
export const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;
