import { classes } from "@/lib/css";

export const styles = {
  tech: "group/tech inline-flex items-center gap-[0.42em] whitespace-nowrap text-white",
  /* On hover the logo takes its brand colour and grows a little, so the black-and-white brands answer too. */
  logo: classes(
    "size-[0.95em] shrink-0 fill-current [transition:fill_0.3s,scale_0.4s_var(--ease-smooth)]",
    "group-hover/tech:fill-[var(--brand,currentColor)] motion-safe:group-hover/tech:scale-120",
  ),
} as const;
