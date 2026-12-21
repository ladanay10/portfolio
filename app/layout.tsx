import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import { person, siteUrl } from "@/content/person";
import "./globals.css";

const fixel = localFont({
  src: "../fonts/Fixel.var.woff2",
  weight: "100 900",
  variable: "--font-fixel",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "87.5% 100%" }],
});

const title = `${person.name}, full-stack developer`;

/** Web Analytics only exists on Vercel: elsewhere its script is missing and the request fails. */
const onVercel = process.env.VERCEL === "1";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title,
  description: `${person.pitch} ${person.availability}.`,
  openGraph: { title, description: person.pitch, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fixel.variable}>
      <body>
        {children}
        {onVercel && <Analytics />}
      </body>
    </html>
  );
}
