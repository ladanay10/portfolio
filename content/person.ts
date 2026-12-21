/** Who the site is about, and how to get in touch. */
export const person = {
  name: "Andrii Ladanai",
  role: "Full-stack developer",
  pitch:
    "I build web and mobile products end to end: React and Next.js interfaces, React Native apps, Node.js and NestJS APIs, and the databases under them.",
  availability: "Available for contract work",
  email: "ladanayandriy@gmail.com",
} as const;

/** The address the site is served at: links in previews and the canonical URL start here. */
export const siteUrl = "https://andrii-ladanai.vercel.app";

/** Where else to find me, in the order the contact section lists them. */
export const links = {
  linkedin: { href: "https://www.linkedin.com/in/andriy-ladanay-09382b26b/", label: "LinkedIn" },
  github: { href: "https://github.com/ladanay10", label: "GitHub" },
  resume: { href: "/Andrii-Ladanai-Resume.pdf", label: "Resume (PDF)" },
} as const;

/** Short facts beside the contact details. */
export const facts = [
  { term: "Based in", detail: "Lviv, Ukraine" },
  { term: "Speaks", detail: "Ukrainian (native), English (B1)" },
  { term: "Looking for", detail: "Contract work" },
] as const;
