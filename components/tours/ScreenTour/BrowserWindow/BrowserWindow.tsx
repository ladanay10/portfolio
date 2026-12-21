import Image from "next/image";
import type { Ref } from "react";
import { cssVars } from "@/lib/css";
import type { ScreenStop } from "@/types/tour";
import type { SwipeHandlers } from "../hooks/useSwipe";
import { shape, zoomOn } from "../helpers/screen";
import { ZoomButton } from "./ZoomButton";
import { styles } from "./styles";

type Props = {
  ref: Ref<HTMLElement>;
  screenRef: Ref<HTMLDivElement>;
  stops: readonly ScreenStop[];
  /** What the badge beside the address says about the screens. */
  badge: string;
  current: number;
  /** The window has moved in on the current screen's important part. */
  close: boolean;
  /** The computer layout: the window moves in on the wide focus, else on the narrow one. */
  fit: boolean;
  /** The screen's height on the page, which caps how close the window moves in. */
  screenHeight: number;
  /** Load every screen now, so the next one is there when the window turns to it. */
  eager: boolean;
  swipe: SwipeHandlers;
  onZoom: () => void;
};

/**
 * One browser window that shows the current stop's page. It takes the shape of the screen it shows; the screens lie
 * on top of each other and fade in turn.
 */
export function BrowserWindow({ ref, screenRef, stops, badge, current, close, fit, screenHeight, eager, swipe, onZoom }: Props) {
  const stop = stops[current];
  const form = shape(stop);

  return (
    <figure ref={ref} className={styles.window} data-device={form < 1 ? "phone" : "wide"} style={cssVars({ "--shape": form })}>
      <figcaption className={styles.chrome}>
        <span className={styles.lights} aria-hidden="true" />
        <span className={styles.page}>{stop.page}</span>
        <span className={styles.badge}>{badge}</span>
        {stop.focus && <ZoomButton close={close} onClick={onZoom} />}
      </figcaption>
      <div ref={screenRef} className={styles.screen} {...swipe}>
        {stops.map((shot, i) => (
          <div
            key={shot.screen.src}
            className={styles.shot}
            data-shown={i === current}
            style={{ ...cssVars({ "--crop": shot.crop }), transform: i === current && close ? zoomOn(shot, fit, screenHeight) : undefined }}
          >
            <Image
              className={styles.image}
              src={shot.screen.src}
              alt={shot.screen.alt}
              width={shot.screen.width}
              height={shot.screen.height}
              unoptimized
              loading={eager ? "eager" : "lazy"}
              aria-hidden={i !== current}
            />
          </div>
        ))}
      </div>
    </figure>
  );
}
