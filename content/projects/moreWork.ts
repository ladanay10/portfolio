import type { SmallProject } from "@/types/project";

/** Smaller projects, told in a sentence each. */
export const moreWork = [
  {
    name: "Admin panel for a mobile app",
    text: "Create, edit and delete flows, several interface languages, statistics from Firebase.",
    tech: ["React", "Firebase"],
  },
  {
    name: "Domain monitoring platform",
    text: "Shipped Stripe payments and fixed bugs in the interface and the business logic.",
    tech: ["Stripe"],
  },
  {
    name: "Landing page on a CMS",
    text: "Content the client edits in Strapi, responsive layout, Framer Motion animations.",
    tech: ["Strapi", "Framer Motion"],
  },
  {
    name: "Maps in React Native",
    text: "Map features and app screens on a consistent component system.",
    tech: ["React Native", "Mapbox", "react-native-maps"],
  },
] as const satisfies readonly SmallProject[];
