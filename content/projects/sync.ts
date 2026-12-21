import type { DemoProject } from "@/types/project";

export const sync = {
  name: "HubSpot browser extension",
  summary: "Carries changes from HubSpot into a client's legacy product in real time, so nobody types the same data twice.",
  did: ["The extension that works alongside HubSpot", "A lightweight API layer between the two systems"],
  tech: ["HubSpot", "REST APIs", "Browser extension"],
} as const satisfies DemoProject;
