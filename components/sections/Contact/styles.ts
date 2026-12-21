import { classes } from "@/lib/css";

export const styles = {
  contact: "flex min-h-[calc(100svh-var(--spacing-header))] flex-col px-gutter pt-50 pb-8",
  heading: "text-[clamp(22px,2vw,32px)] leading-[1.3] font-medium tracking-[-0.01em]",
  email: classes(
    "mt-3 mb-9 self-start whitespace-nowrap text-white",
    "text-[min(8vw,138px)] leading-[1.2] font-medium font-stretch-semi-condensed tracking-[-0.045em]",
  ),
  links: "flex flex-wrap items-center gap-x-8 gap-y-5",
  facts: "mt-auto grid grid-cols-[repeat(3,1fr)] gap-8 pt-24 max-phone:grid-cols-[1fr] max-phone:gap-5",
  term: "text-subtle",
  detail: "max-w-[34ch] text-white",
} as const;
