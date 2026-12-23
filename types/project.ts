import type { PhoneStop, ScreenStop } from "./tour";

/** What every project shows first: its name, what it is, and what it is built with. */
export type ProjectIntro = {
  name: string;
  summary: string;
  tech: readonly string[];
};

/** A project told on a route: the tour's name for screen readers, and the colour of its route. */
type Tour = {
  label: string;
  accent: string;
};

/** A project with an article of its own, listed at the top of the section. */
export type CaseProject = ProjectIntro &
  Tour & {
    /** The article's anchor, which the list at the top links to. */
    id: string;
    /** What it is and which part I built, in a few words for the list at the top. */
    kind: string;
    /** What I did on it, one line each. */
    did: readonly string[];
    /** The screen the list at the top shows for it, in a phone or in a browser window. */
    cover: { src: string; shape: "phone" | "window" };
  };

/** The mobile app, told on a route of phone screens. */
export type AppProject = CaseProject & {
  stops: readonly PhoneStop[];
};

/** A web platform, told on a route of pages in a browser window. */
export type PlatformProject = CaseProject & {
  /** What the window's badge says about the screens: made-up data, a hidden name. */
  badge: string;
  stops: readonly ScreenStop[];
};

/** A smaller project, told in one row: when, what I built, and with what. */
export type SmallProject = Pick<ProjectIntro, "name" | "tech"> & {
  /** The months I worked on it. */
  period: string;
  text: string;
  /** Where its code can be read, when it is public. */
  links?: readonly { label: string; href: string }[];
};
