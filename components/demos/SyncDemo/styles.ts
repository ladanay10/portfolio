import { classes } from "@/lib/css";

/* The CRM on top, the old product at the bottom, the wire between them. --orange is HubSpot's colour. */
const sync = classes(
  "absolute inset-0 grid grid-rows-[auto_1fr_auto] p-[6cqw] text-[clamp(13px,2.2cqw,18px)] [--orange:#ff7a59]",
  "[&_:focus-visible]:outline-(--orange) [&_:focus-visible]:outline-offset-2",
  "max-phone:relative max-phone:px-4.5 max-phone:py-5.5",
);

export const styles = { sync } as const;
