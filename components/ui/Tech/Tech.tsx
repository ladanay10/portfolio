import { Logo } from "@/components/ui/Logo";
import { icons } from "@/content/icons";
import { cssVars } from "@/lib/css";
import { styles } from "./styles";

type Props = {
  name: string;
  /** Its place in a list, for an entrance that runs along it. */
  index?: number;
};

/** A technology name with its logo. On hover the logo takes its brand colour and grows a little. */
export function Tech({ name, index }: Props) {
  return (
    <li className={styles.tech} data-slot="tech" style={cssVars({ "--brand": icons[name]?.color, "--i": index })}>
      <Logo name={name} className={styles.logo} />
      {name}
    </li>
  );
}
