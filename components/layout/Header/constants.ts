import { SECTION } from "@/constants/sections";

/** The header's links, in page order. */
export const NAV = [
  { id: SECTION.skills, label: "Skills" },
  { id: SECTION.projects, label: "Projects" },
  { id: SECTION.contact, label: "Contact" },
] as const;
