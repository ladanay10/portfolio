/** How a chapter's bar is drawn: passed, still ahead, filling while the tour plays it, or full while paused on it. */
export function chapterState(stop: number, current: number, runs: boolean) {
  return stop < current ? "done" : stop > current ? "ahead" : runs ? "now" : "chosen";
}
