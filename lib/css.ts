import { clsx, type ClassValue } from "clsx";
import type { CSSProperties } from "react";
import { extendTailwindMerge } from "tailwind-merge";

/** Joins groups of utility classes written apart for reading: layout, type, states, screens. */
export function classes(...groups: string[]) {
  return groups.join(" ");
}

/* tailwind-merge has to know the theme's own names (app/globals.css), or it takes text-muted and text-lead for one thing. */
const merge = extendTailwindMerge({
  extend: {
    theme: {
      color: ["black", "white", "muted", "subtle", "line", "track", "panel"],
      text: ["hero", "section", "display", "display-long", "title", "lead", "summary", "body"],
      spacing: ["gutter", "header"],
      ease: ["smooth"],
    },
  },
});

/** Class names from conditions, where a later utility overrides an earlier one of the same kind. */
export function cn(...inputs: ClassValue[]) {
  return merge(clsx(inputs));
}

/** CSS custom properties for a `style` attribute, which React's types do not know. */
export function cssVars(vars: Record<`--${string}`, string | number | undefined>) {
  return vars as CSSProperties;
}
