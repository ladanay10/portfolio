import Image from "next/image";
import { cn, cssVars } from "@/lib/css";
import type { RouteStop } from "@/types/route";
import type { PhoneStop } from "@/types/tour";
import { SCREEN } from "./constants";
import { styles } from "./styles";

type Props = {
  stop: PhoneStop;
  /** Where on the route it stands, in units. */
  place: RouteStop;
  /** The dot has reached it: the phone wakes up. */
  passed: boolean;
  /** The whole route is on screen: a click on the phone chooses it, and its text is in the chapters instead. */
  fit: boolean;
  /** The text goes under the phone rather than beside it. */
  tall: boolean;
  /** The camera is pulled back: the phone is lit, and only its name is left to read. */
  far: boolean;
  /** The tour is close: load its screens. */
  near: boolean;
  onChoose: () => void;
};

/** A stop on the DriveMate route: a phone that wakes up when the dot arrives, and its text beside or under it. */
export function TripStop({ stop, place, passed, fit, tall, far, near, onChoose }: Props) {
  return (
    <li
      className={styles.stop}
      data-slot="stop"
      data-passed={passed}
      data-tall={tall}
      data-far={far}
      style={cssVars({ "--x": place.x, "--y": place.phone })}
    >
      <div
        className={styles.phone}
        data-slot="phone"
        onClick={fit ? onChoose : undefined}
        style={cssVars({ "--tap-x": `${stop.tap?.[0] ?? 50}%`, "--tap-y": `${stop.tap?.[1] ?? 50}%` })}
      >
        {stop.screens.map((screen, i) => (
          <Image
            key={screen.src}
            className={cn(styles.screen, i > 0 && styles.opened)}
            src={screen.src}
            alt={screen.alt}
            width={SCREEN.width}
            height={SCREEN.height}
            sizes={SCREEN.sizes}
            quality={SCREEN.quality}
            loading={near ? "eager" : "lazy"}
          />
        ))}
        {stop.tap && <span className={styles.tap} />}
      </div>
      {!fit && (
        <div className={styles.text} data-slot="text">
          <h4 className={styles.name}>{stop.title}</h4>
          <p className={styles.description}>{stop.text}</p>
        </div>
      )}
    </li>
  );
}
