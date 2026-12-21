import { classes } from "@/lib/css";

/* On a phone only the icon shows; the words stay for screen readers. */
export const styles = {
  button: classes(
    "flex h-7 flex-none items-center gap-1.5 rounded-md border border-[#3d3d3d] pr-2.5 pl-2 text-white transition-colors duration-300 hover:border-[#8a8a8a]",
    "max-phone:w-8 max-phone:justify-center max-phone:p-0",
  ),
  icon: "w-4 fill-none stroke-current stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]",
  label: "max-phone:sr-only",
} as const;
