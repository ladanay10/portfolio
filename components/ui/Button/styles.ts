import { cva, type VariantProps } from "class-variance-authority";

/** The page's one button: white, and black on hover or while it shows a result. */
export const buttonVariants = cva(
  "inline-block border border-white bg-white px-6 pt-3.25 pb-3.5 font-medium text-black transition-colors duration-300 hover:bg-black hover:text-white",
  {
    variants: {
      inverted: { true: "bg-black text-white", false: "" },
    },
    defaultVariants: { inverted: false },
  },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
