import { ANSWER } from "./constants";

export type SentenceState = "correct" | "wrong" | "open";

/** Whether the placed words make the sentence, make a wrong one, or leave room for more. */
export function sentenceState(placed: readonly string[]): SentenceState {
  if (placed.length < ANSWER.length) return "open";
  return placed.every((word, i) => word === ANSWER[i]) ? "correct" : "wrong";
}
