import { useId } from 'react';

import styles from './PathMap.module.css';
import { BORDERS, COASTLINES, GRATICULE } from './pathMap.paths';
import type { CityKey } from '../../../../model';

/** The cities on the map and where their labels sit (About page design, Fig. 2) */
const POINTS: Record<
  CityKey,
  { x: number; y: number; label: { x: number; y: number; end?: boolean } }
> = {
  kharkiv: { x: 720.8, y: 113.4, label: { x: 736, y: 108 } },
  dublin: { x: 579.1, y: 102.2, label: { x: 566, y: 124, end: true } },
  toronto: { x: 335.4, y: 134.5, label: { x: 320, y: 131, end: true } },
};

/** The moves, in order: the curve and where its label sits */
const ROUTES = [
  { d: 'M720.8 113.4 Q650 50 587.2 96.3', label: { x: 652, y: 66 } },
  { d: 'M579.1 102.2 Q457 30 343 128', label: { x: 459, y: 60 } },
];

/** The strings from each city to its pinned note (desktop only) */
const STRINGS: Record<CityKey, string> = {
  kharkiv: 'M720.8 113.4 Q820 195 930 240',
  dublin: 'M579.1 102.2 Q604 200 585 290',
  toronto: 'M335.4 134.5 Q250 180 170 190',
};

const LONGITUDES = [
  { x: 200, text: '120°W' },
  { x: 400, text: '60°W' },
  { x: 600, text: '0°' },
  { x: 800, text: '60°E' },
  { x: 1000, text: '120°E' },
];
const LATITUDES = [
  { y: 77, text: '60°N' },
  { y: 177, text: '30°N' },
  { y: 277, text: '0°' },
  { y: 377, text: '30°S' },
];

type PathMapProps = {
  /** Each city's label on the map: "I · UKRAINE" */
  labels: Record<CityKey, string>;
  /** Each move, in route order: the year and the distance ("2022", "2 910") */
  moves: { year: number; km: string }[];
};

/**
 * The My Path map (About page design, Fig. 2): the world in plate carrée with its 30° graticule,
 * the coastlines, the borders of the three countries, the route between the cities with the year
 * and distance of each move, the cities, and the strings to the pinned notes.
 *
 * Decorative (`aria-hidden`): the notes and the figure's caption carry the content.
 */
export function PathMap({ labels, moves }: PathMapProps) {
  const arrow = `${useId()}-arrow`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 467"
      preserveAspectRatio="xMidYMid meet"
      className={styles.map}
    >
      <defs>
        <marker
          id={arrow}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="8"
          markerHeight="8"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path d="M1 1 L9 5 L1 9" className={styles.arrowHead} />
        </marker>
      </defs>

      <rect
        x="0"
        y="0"
        width="1200"
        height="467"
        className={styles.frame}
        vectorEffect="non-scaling-stroke"
      />
      <path d={GRATICULE} className={styles.graticule} vectorEffect="non-scaling-stroke" />
      <path d={BORDERS} className={styles.borders} vectorEffect="non-scaling-stroke" />
      <path d={COASTLINES} className={styles.coast} vectorEffect="non-scaling-stroke" />

      <g className={styles.degrees}>
        {LONGITUDES.map(({ x, text }) => (
          <text key={text} x={x} y={14} textAnchor="middle">
            {text}
          </text>
        ))}
        {LATITUDES.map(({ y, text }) => (
          <text key={text} x={6} y={y}>
            {text}
          </text>
        ))}
      </g>

      {ROUTES.map(({ d }) => (
        <path
          key={d}
          d={d}
          markerEnd={`url(#${arrow})`}
          className={styles.route}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <g className={styles.moves} textAnchor="middle">
        {ROUTES.map(({ d, label }, index) => (
          <text key={d} x={label.x} y={label.y}>
            {`${moves[index]?.year ?? ''} · ${moves[index]?.km ?? ''} KM`}
          </text>
        ))}
      </g>

      <g className={styles.strings}>
        {Object.entries(STRINGS).map(([key, d]) => (
          <path key={key} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>

      {Object.entries(POINTS).map(([key, { x, y }]) => (
        <g key={key}>
          <circle cx={x} cy={y} r={10} className={styles.ring} vectorEffect="non-scaling-stroke" />
          <circle cx={x} cy={y} r={4.5} className={styles.dot} />
        </g>
      ))}
      <g className={styles.cities}>
        {(Object.keys(POINTS) as CityKey[]).map((key) => {
          const { label } = POINTS[key];
          return (
            <text key={key} x={label.x} y={label.y} textAnchor={label.end ? 'end' : 'start'}>
              {labels[key]}
            </text>
          );
        })}
      </g>
    </svg>
  );
}
