import { cva } from "class-variance-authority";

/* Beside a preview the lines stand one under another; under a tour, in columns, one per chapter. */

const heading = cva("text-[17px] font-normal text-muted", {
  variants: {
    layout: { rows: "pt-7", columns: "" },
  },
});

const list = cva("", {
  variants: {
    layout: {
      rows: "",
      columns: "grid grid-cols-5 gap-x-8 pt-2.5 max-tablet:grid-cols-2 max-tablet:gap-y-5 max-phone:grid-cols-1 max-phone:gap-3.5",
    },
  },
});

const item = cva("text-white", {
  variants: {
    layout: {
      rows: "border-b border-line py-2",
      columns: "border-t border-line pt-3 text-pretty",
    },
  },
});

export const styles = { heading, list, item };
