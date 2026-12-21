import { classes } from "@/lib/css";

/* The demo sets --orange, HubSpot's colour. */
export const styles = {
  card: "w-[min(100%,27em)] justify-self-start rounded-[0.7em] bg-white px-[1.4em] pt-[1.3em] pb-[1.5em] text-[#213343]",
  brand: "flex items-center gap-[0.4em] font-semibold",
  logo: "w-[1.3em] fill-(--orange)",
  deal: "mt-[0.7em] text-[1.6em] leading-[1.2] font-semibold tracking-[-0.02em]",
  stages: "mt-[1em] grid grid-cols-[repeat(3,auto)] gap-[0.35em]",
  stage: classes(
    "rounded-[0.35em] bg-[#e8edf2] px-[0.5em] py-[0.6em] whitespace-nowrap text-[#213343] transition-colors duration-300",
    "hover:not-aria-pressed:bg-[#d3dce5] aria-pressed:bg-(--orange) aria-pressed:font-semibold",
    "max-phone:text-[0.92em]",
  ),
} as const;
