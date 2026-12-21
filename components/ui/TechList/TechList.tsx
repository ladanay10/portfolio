import { Tech } from "@/components/ui/Tech";
import { cn } from "@/lib/css";

type Props = {
  items: readonly string[];
  /** The space above the list, which depends on where it stands. */
  className?: string;
};

/** What a project is built with: a wrapping row of logos and names. */
export function TechList({ items, className }: Props) {
  return (
    <ul className={cn("flex flex-wrap gap-x-4.5 gap-y-1.5", className)} aria-label="Technologies">
      {items.map((name) => (
        <Tech key={name} name={name} />
      ))}
    </ul>
  );
}
