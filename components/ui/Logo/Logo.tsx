import { icons } from "@/content/icons";

type Props = {
  name: string;
  className?: string;
};

/** A technology's logo, drawn in the current text colour; nothing when the icon set has none. */
export function Logo({ name, className }: Props) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={icon.path} />
    </svg>
  );
}
