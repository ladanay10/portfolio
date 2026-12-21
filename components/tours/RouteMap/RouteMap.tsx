"use client";

import { useId, useImperativeHandle, useRef, type Ref } from "react";
import type { Route } from "@/types/route";
import { OVERHANG, RADIUS, STREET_TILE } from "./constants";
import { styles } from "./styles";

export type RouteMapHandle = {
  /**
   * Puts the dot `travelled` along the route and colours the route up to it; with `stemTop`, the stem runs from
   * there down to the dot. Returns where the dot is, or null while the route is not drawn.
   */
  place: (travelled: number, stemTop?: number) => DOMPoint | null;
};

type Props = {
  ref: Ref<RouteMapHandle>;
  /** Null until the tour knows where its stops are. */
  route: Route | null;
  /** The map's size, in route units. */
  box?: { width: number; height: number };
  /** Where the streets start and how far down they reach, when that is not the map's own height. */
  streets?: { y: number; height: number };
  /** How many stops the dot has reached: their markers turn white. */
  passed: number;
  /** A line from the dot up to what rides above it. */
  stem?: boolean;
};

/** The streets, the route through the stops with a marker at each, and the dot that drives along it. */
export function RouteMap({ ref, route, box, streets, passed, stem = false }: Props) {
  const pattern = `streets-${useId()}`;
  const lineRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const stemRef = useRef<SVGLineElement>(null);

  useImperativeHandle(
    ref,
    () => ({
      place(travelled, stemTop) {
        const line = lineRef.current;
        const dot = dotRef.current;
        if (!line || !dot) return null;
        const length = line.getTotalLength();
        const point = line.getPointAtLength(travelled);
        line.style.strokeDashoffset = String(1 - travelled / length);
        dot.setAttribute("transform", `translate(${point.x} ${point.y})`);
        const stemLine = stemRef.current;
        if (stemLine && stemTop !== undefined) {
          stemLine.setAttribute("x1", String(point.x));
          stemLine.setAttribute("x2", String(point.x));
          stemLine.setAttribute("y1", String(stemTop));
          stemLine.setAttribute("y2", String(point.y));
        }
        return point;
      },
    }),
    [],
  );

  const area = streets ?? { y: 0, height: box?.height ?? 0 };

  return (
    <svg className={styles.map} viewBox={box && `0 0 ${box.width} ${box.height}`} aria-hidden="true">
      <defs>
        <pattern
          id={pattern}
          width={STREET_TILE.width}
          height={STREET_TILE.height}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${STREET_TILE.tilt})`}
        >
          {[STREET_TILE.main, STREET_TILE.lanes].map((street) => (
            <path key={street.d} d={street.d} stroke={street.stroke} strokeWidth={street.width} />
          ))}
        </pattern>
      </defs>
      {route && box && (
        <>
          <rect x={-OVERHANG} y={area.y} width={box.width + 2 * OVERHANG} height={area.height} fill={`url(#${pattern})`} />
          <path className={styles.ahead} d={route.d} />
          <path ref={lineRef} className={styles.line} data-slot="line" d={route.d} pathLength={1} />
          {stem && <line ref={stemRef} className={styles.stem} />}
          {route.stops.map((stop, i) => (
            <circle key={i} className={styles.marker} data-passed={i < passed} cx={stop.x} cy={stop.y} r={RADIUS.marker} />
          ))}
          <g ref={dotRef}>
            <circle className={styles.halo} r={RADIUS.halo} />
            <circle className={styles.dot} r={RADIUS.dot} />
          </g>
        </>
      )}
    </svg>
  );
}
