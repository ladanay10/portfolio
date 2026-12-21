/** A part of a screen as fractions of it: x, y, width and height. */
export type Rect = readonly [x: number, y: number, width: number, height: number];

/** A stop on the DriveMate route: one phone screen, or two when a tap on the first opens the second. */
export type PhoneStop = {
  title: string;
  text: string;
  screens: readonly { src: string; alt: string }[];
  /** Where the first screen was tapped, in percent of it: the second one opens from there. */
  tap?: readonly [x: number, y: number];
};

/** A stop on a platform's route: one page in the browser window. */
export type ScreenStop = {
  title: string;
  text: string;
  /** What the window's address bar says. */
  page: string;
  screen: { src: string; alt: string; width: number; height: number };
  /** Where the window moves in on a desktop page. A phone screen has none: it is shown whole. */
  focus?: { wide: Rect; narrow: Rect };
  /**
   * A phone screen on a narrow page fills the window's width, so only a band of it shows: 0 shows the top, 1 the
   * bottom, as in CSS object-position.
   */
  crop?: number;
};
