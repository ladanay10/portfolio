import type { ComponentProps } from "react";
import { cn } from "@/lib/css";
import { buttonVariants, type ButtonVariants } from "./styles";

type Props = ComponentProps<"button"> & ButtonVariants;

/** A button in the page's style. For a link that looks the same, use `buttonVariants` on the `<a>`. */
export function Button({ className, inverted, type = "button", ...props }: Props) {
  return <button type={type} className={cn(buttonVariants({ inverted }), className)} {...props} />;
}
