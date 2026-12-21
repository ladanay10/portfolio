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

/** What I did on a project, one line each. */
type Work = {
  did: readonly string[];
};

/** The mobile app, told on a route of phone screens. */
export type AppProject = ProjectIntro &
  Tour & {
    stops: readonly PhoneStop[];
    features: readonly { name: string; text: string }[];
  };

/** A web platform, told on a route of pages in a browser window. */
export type PlatformProject = ProjectIntro &
  Tour &
  Work & {
    stops: readonly ScreenStop[];
  };

/** A project shown beside a preview rebuilt for the page. */
export type DemoProject = ProjectIntro & Work;

/** A smaller project, told in a sentence. */
export type SmallProject = Pick<ProjectIntro, "name" | "tech"> & {
  text: string;
};
