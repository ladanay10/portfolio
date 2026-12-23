import { cva } from "class-variance-authority";
import { classes } from "@/lib/css";

export const styles = {
  list: classes(
    "group/list mt-10 grid grid-cols-4 gap-x-5 gap-y-9",
    "max-tablet:grid-cols-2 max-phone:gap-x-3 max-phone:gap-y-7",
  ),
  /* Hovering one card dims the others, as in the header, and lifts its screen a little. */
  card: "group/card block transition-opacity duration-300 group-hover/list:[&:not(:hover)]:opacity-40",
  /* A dark panel with the route's colour along its top; the screen stands in it and is cut off at the bottom. */
  cover: classes(
    "relative block aspect-[4/3] overflow-hidden rounded-[10px] bg-panel",
    "before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-1 before:bg-(--accent) before:content-['']",
  ),
  screen: cva(
    "absolute block overflow-hidden motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-smooth motion-safe:group-hover/card:-translate-y-2",
    {
      variants: {
        shape: {
          phone: "top-[12%] left-1/2 aspect-[320/696] w-[36%] -translate-x-1/2 rounded-[12px] shadow-[0_0_0_1px_#4d4d4d]",
          window: "top-[14%] left-[9%] aspect-[16/10] w-full rounded-[6px]",
        },
      },
    },
  ),
  image: "object-cover object-top-left",
  name: "block pt-4 text-[22px] leading-[1.3] tracking-[-0.015em] text-balance text-white max-phone:pt-3 max-phone:text-[17px]",
  kind: "block pt-1 text-pretty max-phone:text-[15px]",
} as const;
