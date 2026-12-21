import { classes } from "@/lib/css";

export const styles = {
  header: classes(
    "sticky top-0 z-10 flex h-header items-center justify-between gap-4 bg-black px-gutter text-white",
    "max-narrow:text-[15px] max-mini:gap-2 max-mini:text-[14px]",
  ),
  name: "font-semibold",
  nav: "group/nav flex gap-[clamp(16px,2.4vw,32px)] max-mini:gap-3",
  /* Hovering one link dims the others. */
  link: "transition-colors duration-300 group-hover/nav:[&:not(:hover)]:text-subtle",
} as const;
