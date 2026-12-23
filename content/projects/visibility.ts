import type { PlatformProject } from "@/types/project";

export const visibility = {
  id: "ai-search-visibility",
  name: "AI search visibility platform",
  kind: "SaaS, front and back end",
  cover: { src: "/visibility/tracking.webp", shape: "window" },
  label: "Platform screens",
  accent: "#ff6c1a",
  badge: "Sample data",
  summary: "SaaS that shows companies how often AI assistants recommend them, for which questions, and who comes up instead.",
  did: [
    "Sign-in, sessions and roles on the client and the server",
    "Error monitoring, product analytics and feature flags",
    "API pagination, sorting, search and combinable filters",
    "Shared component library and marketing pages from Figma",
    "Unit and integration tests for the critical flows",
  ],
  tech: ["React", "TypeScript", "tRPC", "React Query", "Hono", "Drizzle", "PostgreSQL", "ClickHouse", "Tailwind CSS", "Clerk", "Sentry", "PostHog"],
  /**
   * The platform's own screens with made-up data, in the order a customer goes through them, taken at twice their
   * size. Each screen is shown whole, then the window moves in on `focus`: x, y, width and height as fractions of the
   * screen, for a wide window and for a phone.
   */
  stops: [
    {
      title: "Track the answers",
      text: "The platform asks AI assistants the questions buyers ask and charts how often the brand comes up, by topic and by assistant.",
      page: "AI Visibility / Summary",
      screen: {
        src: "/visibility/tracking.webp",
        alt: "Summary page: visibility by topic and by AI assistant over four weeks, and a table of topics with their questions, visibility and search volume",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.19, 0.08, 0.52, 0.52], narrow: [0.19, 0.1, 0.41, 0.32] },
    },
    {
      title: "Compare with competitors",
      text: "Who gets recommended instead, how that changes week to week, and which new names have started to appear.",
      page: "AI Visibility / Competitors",
      screen: {
        src: "/visibility/competitors.webp",
        alt: "Competitors page: five competitors ranked by visibility, their visibility over time, and three newly discovered competitors with the articles they appear in",
        width: 2560,
        height: 1600,
      },
      focus: { wide: [0.25, 0.1, 0.56, 0.56], narrow: [0.25, 0.12, 0.36, 0.34] },
    },
    {
      title: "Find the sources",
      text: "The articles and threads the answers draw on, how often each one appears, and which brands it mentions.",
      page: "AI Visibility / AI Sources",
      screen: {
        src: "/visibility/sources.webp",
        alt: "AI sources page: articles and forum threads that AI answers cite, with their type, authority and the brands they mention",
        width: 2560,
        height: 1600,
      },
      focus: { wide: [0.25, 0.22, 0.6, 0.6], narrow: [0.25, 0.27, 0.45, 0.3] },
    },
    {
      title: "Fix the website",
      text: "An audit scores every page, lists the technical issues that can hurt visibility in AI answers, and tracks the score over time.",
      page: "Web Health / Site Audit",
      screen: {
        src: "/visibility/audit.webp",
        alt: "Site audit page: a health score of 8.8 out of 10, scores for each page, the top issues and the score over three months",
        width: 2880,
        height: 1800,
      },
      focus: { wide: [0.21, 0.08, 0.68, 0.6], narrow: [0.22, 0.1, 0.4, 0.38] },
    },
    {
      title: "Plan the content",
      text: "A monthly board of articles to write, pages to refresh and fixes to make, from to-do to complete.",
      page: "Automation / Monthly Plan",
      screen: {
        src: "/visibility/plan.webp",
        alt: "Monthly plan: content tasks for December grouped by week, in To-do, In progress, Waiting and Complete columns",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.19, 0, 0.65, 0.6], narrow: [0.19, 0.06, 0.36, 0.36] },
    },
  ],
} as const satisfies PlatformProject;
