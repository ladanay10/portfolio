/** The skills table: groups of technologies, each with a logo in content/icons.ts. */
export const skills = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "Astro", "TypeScript", "Redux Toolkit", "Tailwind CSS", "MUI", "SCSS", "Framer Motion"],
  },
  { group: "Mobile", items: ["React Native", "Mapbox", "react-native-maps", "In-app purchases"] },
  { group: "Backend", items: ["Node.js", "NestJS", "Express", "JWT", "OAuth", "REST APIs", "WebSocket"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "Azure SQL"] },
  { group: "Cloud and integrations", items: ["Firebase", "Vercel", "Cloudflare Workers", "Stripe", "HubSpot", "Strapi", "Sanity"] },
  { group: "Testing and delivery", items: ["Docker", "GitHub Actions", "Git", "Postman", "Playwright", "Unit tests"] },
  { group: "AI-assisted work", items: ["Claude Code", "OpenAI Codex"] },
] as const;
