import type { PlatformProject } from "@/types/project";

export const hiring = {
  id: "ai-recruitment",
  name: "AI recruitment platform",
  kind: "Web app and PWA, front and back end",
  cover: { src: "/hiring/shortlist.webp", shape: "window" },
  label: "Hiring screens",
  /* The product's own colour on dark backgrounds. */
  accent: "#c9a9f0",
  badge: "Sample data",
  summary:
    "Hiring software where one AI agent works for the employer and another for the candidate, and every claim about a person quotes its source.",
  did: [
    "Employer workspace, from the brief to the shortlist and cases",
    "Mobile-first candidate app, installable as a PWA",
    "Operator console with costs, health and agent test benches",
    "NestJS API scoped per company, with append-only consent records",
    "AI calls behind one client, with schema checks and eval sets",
  ],
  tech: ["Next.js", "React", "TypeScript", "React Query", "Tailwind CSS", "NestJS", "PostgreSQL", "Drizzle", "Zod", "AWS Bedrock", "Clerk", "PostHog"],
  /**
   * The product's own screens with its sample data, in the order a hire goes: the employer's side, then the
   * candidate's. Every page was taken at 1600 x 1000, at twice its size.
   */
  stops: [
    {
      title: "Start from the brief",
      text: "The employer pastes a job description. The agent finds each requirement in their words and asks what the brief leaves out.",
      page: "Jobs / Product designer / Questions",
      screen: {
        src: "/hiring/questions.webp",
        alt: "The employer's agent has read a product designer brief and asks why the role is open, with a box to answer in your own words",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.2, 0.33, 0.42, 0.36], narrow: [0.21, 0.35, 0.34, 0.28] },
    },
    {
      title: "Confirm the requirements",
      text: "Must-haves, nice-to-haves and conditions, each traced to the employer's words. Confirming starts the search.",
      page: "Jobs / Product designer / Requirements",
      screen: {
        src: "/hiring/requirements.webp",
        alt: "Requirements for a product designer: two must-haves, one nice-to-have and no conditions yet, with a Confirm and search button",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.2, 0.34, 0.56, 0.64], narrow: [0.2, 0.36, 0.4, 0.4] },
    },
    {
      title: "Approve every line",
      text: "The candidate's own agent talks with them about their CV. Nothing reaches their profile until they tick it.",
      page: "Candidate app / Review",
      screen: {
        src: "/hiring/notes.webp",
        alt: "Candidate app: the notes the agent wrote from their conversation, none ticked yet, each opening to their own words",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.18, 0.08, 0.64, 0.52], narrow: [0.18, 0.08, 0.46, 0.28] },
    },
    {
      title: "A shortlist in seconds",
      text: "Candidates are checked against every must-have in seconds. No score, only counts of what is supported, missing or not known.",
      page: "Jobs / Account executive / Shortlist",
      screen: {
        src: "/hiring/shortlist.webp",
        alt: "A shortlist screened in 4.2 seconds from four sample candidates, each with counts of supported must-haves, mismatches and unknowns",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.2, 0.62, 0.5, 0.3], narrow: [0.2, 0.64, 0.42, 0.26] },
    },
    {
      title: "Check the evidence",
      text: "Each finding quotes the candidate. What the record cannot back is marked Not known and goes to a person.",
      page: "Cases / Platform engineer / Screening",
      screen: {
        src: "/hiring/evidence.webp",
        alt: "One candidate checked against each requirement: two supported with a quote in her own words, and a salary condition marked not known",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.21, 0.19, 0.73, 0.55], narrow: [0.21, 0.19, 0.5, 0.3] },
    },
    {
      title: "The candidate decides",
      text: "A company asks to talk. The candidate sees what it would read and answers Interested or Not now.",
      page: "Candidate app / Opportunities",
      screen: {
        src: "/hiring/opportunities.webp",
        alt: "Candidate app: a company would like to talk about a senior backend role, with Interested and Not now buttons",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.17, 0.07, 0.45, 0.42], narrow: [0.17, 0.21, 0.28, 0.28] },
    },
  ],
} as const satisfies PlatformProject;
