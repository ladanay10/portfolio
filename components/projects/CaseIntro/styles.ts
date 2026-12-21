import { cva } from "class-variance-authority";

export const styles = {
  intro: "grid grid-cols-2 items-end gap-x-16 gap-y-6 max-tablet:grid-cols-1",
  /** The project's name: very large, or a size smaller for a long name, so it takes two lines rather than three. */
  name: cva("font-stretch-semi-condensed", {
    variants: {
      long: { false: "text-display", true: "text-display-long" },
    },
    defaultVariants: { long: false },
  }),
  summary: "text-summary text-white",
  tech: "pt-4",
};
