import { classes } from "@/lib/css";

/* The lesson sets --yellow. */
const tile = classes(
  "h-[2.6em] cursor-grab touch-none rounded-[0.5em] bg-white px-[0.95em] font-medium text-black active:cursor-grabbing",
  "data-[correct=true]:cursor-default data-[correct=true]:bg-(--yellow)",
);

export const styles = { tile } as const;
