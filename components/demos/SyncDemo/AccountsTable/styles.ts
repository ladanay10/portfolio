import { classes } from "@/lib/css";

/* The old product, kept old on purpose: outset borders, Verdana, a navy title bar. */
export const styles = {
  legacy: classes(
    "w-[min(100%,33em)] justify-self-end border-2 border-[#f3f1ea] bg-[#d6d3ca] text-[0.82em] text-[#1d1d1b] [border-style:outset]",
    "font-[Verdana,Geneva,sans-serif]",
  ),
  bar: "bg-[#35507c] px-[0.7em] py-[0.45em] font-bold text-white",
  table: "m-[0.6em] w-[calc(100%-1.2em)] border-collapse bg-white",
  cell: "border border-[#a5a298] px-[0.6em] py-[0.55em] text-left",
  head: "bg-[#e9e7e0]",
  /* The deal's row flashes whenever its status changes. */
  changed: "motion-safe:*:animate-flash",
} as const;

/** The columns, with the widths of the first and the last. */
export const COLUMNS = [
  { label: "ID", width: "w-[4.4em]" },
  { label: "Account", width: "" },
  { label: "Status", width: "w-[10em]" },
] as const;
