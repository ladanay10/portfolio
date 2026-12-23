import type { PlatformProject } from "@/types/project";

export const website = {
  id: "health-records-website",
  name: "Website for a health-records app",
  kind: "Marketing site and blog",
  cover: { src: "/website/site.webp", shape: "window" },
  label: "Website screens",
  accent: "#13c9a0",
  badge: "Name hidden",
  summary:
    "Marketing site for a mobile app that keeps a family's medical records in one place: a long landing page, pricing and a blog.",
  did: [
    "Landing page rebuilt in Astro and Tailwind CSS, checked against the live site pixel by pixel",
    "Content from Sanity, checked against a schema at build time",
    "Blog with posts, author pages, structured data and a sitemap",
    "Deploys from GitHub Actions to Cloudflare Workers, also after every publish in Sanity",
    "Google Analytics 4 on every page",
  ],
  tech: ["Astro", "TypeScript", "Tailwind CSS", "Sanity", "Cloudflare Workers", "GitHub Actions", "Google Analytics"],
  /**
   * The site's own pages with the product's name and logo taken out, in the order a visitor scrolls through them,
   * taken at twice their size. Each screen is shown whole, then the window moves in on `focus`: x, y, width and height
   * as fractions of the screen, for a wide window and for a phone.
   */
  stops: [
    {
      title: "Open the landing page",
      text: "The first screen says what the app does and links to both app stores. The phone beside the headline is HTML, so it stays sharp at any size.",
      page: "/",
      screen: {
        src: "/website/site.webp",
        alt: "First screen of the website: the headline “One place for every piece of your health story”, app store buttons, and a phone showing a health summary",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.13, 0.12, 0.76, 0.64], narrow: [0.62, 0.17, 0.26, 0.36] },
    },
    {
      title: "See where records come from",
      text: "A dark section explains the national network the app reads records from, so nobody has to remember portal logins.",
      page: "/#network",
      screen: {
        src: "/website/network.webp",
        alt: "Section about the national health network: a short explanation and three cards about no portal accounts, one identity check and records on demand",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.13, 0.08, 0.74, 0.8], narrow: [0.13, 0.14, 0.36, 0.23] },
    },
    {
      title: "Set it up in four steps",
      text: "Four numbered steps go from download to sharing records with a doctor, beside a card that shows records arriving.",
      page: "/#how",
      screen: {
        src: "/website/setup.webp",
        alt: "How it works: four numbered steps and a card listing records retrieved from the network",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.135, 0.285, 0.725, 0.715], narrow: [0.545, 0.35, 0.36, 0.45] },
    },
    {
      title: "Pick a plan",
      text: "Three plans side by side, free, one person or a whole family, each with what it adds.",
      page: "/#pricing",
      screen: {
        src: "/website/plans.webp",
        alt: "Pricing: Free Forever at $0, Individual at $14.99 a month marked most popular, and Family at $25 a month",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.13, 0.12, 0.74, 0.86], narrow: [0.38, 0.35, 0.25, 0.3] },
    },
    {
      title: "Read the blog",
      text: "Posts and their authors come from Sanity. Publishing a post rebuilds the site and deploys it to Cloudflare.",
      page: "/blog",
      screen: {
        src: "/website/blog.webp",
        alt: "Blog page: the headline “Notes for keeping your family’s health organized” and the latest post, about getting ready for a doctor’s visit",
        width: 3200,
        height: 2000,
      },
      focus: { wide: [0.13, 0.13, 0.74, 0.77], narrow: [0.14, 0.555, 0.46, 0.25] },
    },
  ],
} as const satisfies PlatformProject;
