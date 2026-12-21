import type { DemoProject } from "@/types/project";

export const lesson = {
  name: "Language-learning platform",
  summary: "Gamified web app where people learn a language through quizzes and drag-and-drop exercises.",
  did: [
    "Interactive quizzes and drag-and-drop exercises",
    "Node.js backend and the Azure SQL schema",
    "Responsive interface for phone and desktop",
  ],
  tech: ["Next.js", "Node.js", "Azure SQL", "Tailwind CSS"],
} as const satisfies DemoProject;
