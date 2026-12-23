import type { SmallProject } from "@/types/project";

/** Smaller projects, the latest first, told in a row each. The clients' names stay out. */
export const moreWork = [
  {
    period: "Nov – Dec 2026",
    name: "AI session notes from Zoom transcripts",
    text: "After each online class, Claude drafts a note for every client from the Zoom transcript. Whoever ran the class accepts, edits or regenerates it, and a draft never overwrites a newer note.",
    tech: ["Next.js", "Claude API", "Drizzle", "PostgreSQL"],
  },
  {
    period: "Dec 2026",
    name: "Season passes with Stripe",
    text: "A paid pass of one-time coupons for local venues: sign-in with an emailed code, Stripe Checkout, webhooks for payments, refunds and disputes, and a usage report by venue and day.",
    tech: ["Next.js", "Payload CMS", "Stripe", "Resend"],
  },
  {
    period: "Aug – Oct 2026",
    name: "Billing assistant in a Chrome side panel",
    text: "Prepares a finance team's monthly invoices from a legacy system: gathers, reconciles and prefills them, then exports a packet to check. It never sends anything itself; a person does.",
    tech: ["React", "TypeScript", "Chrome extension", "Vitest", "Playwright"],
  },
  {
    period: "Jul 2026",
    name: "Profit tracker for a flower shop",
    text: "A catalogue with purchase and sale prices, a bouquet builder that shows the profit as flowers go in, and income by month. A database trigger keeps past bouquets' prices when the catalogue changes.",
    tech: ["Next.js", "NestJS", "Drizzle", "PostgreSQL"],
    links: [
      { label: "Frontend code", href: "https://github.com/ladanay10/mono-app" },
      { label: "API code", href: "https://github.com/ladanay10/mono-app-api" },
    ],
  },
] as const satisfies readonly SmallProject[];
