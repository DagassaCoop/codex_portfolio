import clsx from 'clsx';
import type { CSSProperties, ReactNode } from 'react';

import styles from './PathStack.module.css';
import { OUTLINES } from './pathStack.paths';
import type { CityKey } from '../../../../model';

type Point = [number, number];
type PanelGeometry = { point: Point; string: string; label: Point };

/**
 * Each country's panel (About page design, tablet 1000 × 600 and phone 600 × 720 viewBoxes): the
 * city, the string from it to the note, the city's label. Newest on top.
 */
const PANELS: Record<CityKey, { tablet: PanelGeometry; phone: PanelGeometry }> = {
  toronto: {
    tablet: { point: [646, 498.6], string: 'M646 498.6 Q718 309.3 790 40', label: [622, 505.6] },
    phone: { point: [414, 511.2], string: 'M414 511.2 Q407 315.6 400 40', label: [388, 519.2] },
  },
  dublin: {
    tablet: {
      point: [640.2, 318.7],
      string: 'M640.2 318.7 Q430.1 349.4 220 300',
      label: [616.2, 325.7],
    },
    phone: {
      point: [461.1, 375.8],
      string: 'M461.1 375.8 Q330.6 247.9 200 40',
      label: [435.1, 383.8],
    },
  },
  kharkiv: {
    tablet: {
      point: [681.4, 225.2],
      string: 'M681.4 225.2 Q735.7 312.6 790 320',
      label: [657.4, 232.2],
    },
    phone: {
      point: [441.7, 297.7],
      string: 'M441.7 297.7 Q420.9 388.9 400 400',
      label: [415.7, 305.7],
    },
  },
};

/** The thread through the cities, over the whole stack (panels and strips, top to bottom) */
const THREAD = {
  tablet: {
    viewBox: '0 0 1000 1920',
    points: [
      [646, 498.6],
      [640.2, 978.7],
      [681.4, 1545.2],
    ],
  },
  phone: {
    viewBox: '0 0 600 2280',
    points: [
      [414, 511.2],
      [461.1, 1155.8],
      [441.7, 1857.7],
    ],
  },
};

/** Where each strip's move label sits, beside the thread (tablet from the left, phone from the right) */
const STRIP_LABELS = [
  { tablet: 'calc(64.44% + 14px)', phone: 'calc(28.09% + 14px)' },
  { tablet: 'calc(66.28% + 14px)', phone: 'calc(24.87% + 14px)' },
];

export type PathStackPanel = {
  key: CityKey;
  /** "TORONTO" */
  city: string;
  /** "Loc. III · 43.65° N · 79.38° W" */
  caption: string;
  /** The country's note (`CityNote`), pinned on the panel */
  note: ReactNode;
};

type PathStackProps = {
  /** Newest first: Toronto, Dublin, Kharkiv */
  panels: PathStackPanel[];
  /** Between the panels, newest first: "↑ 2025 · 5 250 KM" */
  moves: string[];
};

function Thread({ variant }: { variant: 'tablet' | 'phone' }) {
  const { viewBox, points } = THREAD[variant];
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="none"
      className={clsx(styles.thread, styles[variant])}
    >
      {points.slice(1).map(([x2, y2], index) => {
        const [x1, y1] = points[index]!;
        return (
          <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} vectorEffect="non-scaling-stroke" />
        );
      })}
    </svg>
  );
}

function PanelDrawing({
  cityKey,
  city,
  variant,
}: {
  cityKey: CityKey;
  city: string;
  variant: 'tablet' | 'phone';
}) {
  const { point, string, label } = PANELS[cityKey][variant];
  const tablet = variant === 'tablet';
  return (
    <svg
      aria-hidden="true"
      viewBox={tablet ? '0 0 1000 600' : '0 0 600 720'}
      className={clsx(styles.drawing, styles[variant])}
    >
      <path
        d={OUTLINES[cityKey][variant]}
        className={styles.outline}
        vectorEffect="non-scaling-stroke"
      />
      <path d={string} className={styles.string} vectorEffect="non-scaling-stroke" />
      <circle
        cx={point[0]}
        cy={point[1]}
        r={tablet ? 14 : 18}
        className={styles.ring}
        vectorEffect="non-scaling-stroke"
      />
      <circle
        cx={point[0]}
        cy={point[1]}
        r={tablet ? 6 : 8}
        className={styles.dot}
        vectorEffect="non-scaling-stroke"
      />
      <text
        x={label[0]}
        y={label[1]}
        textAnchor="end"
        fontSize={tablet ? 20 : 24}
        className={styles.city}
      >
        {city}
      </text>
    </svg>
  );
}

/**
 * My Path on tablets and phones (About page design): instead of the world map, the three countries
 * as panels, newest on top, each drawn larger with its city and the note pinned on it; between
 * them a strip with the move ("↑ 2025 · 5 250 KM"); one sanguine thread runs through the cities.
 * The drawings are decorative; the notes carry the content.
 */
export function PathStack({ panels, moves }: PathStackProps) {
  return (
    <div className={styles.stack}>
      <Thread variant="tablet" />
      <Thread variant="phone" />
      {panels.map((panel, index) => (
        <div key={panel.key} className={styles.item}>
          <div className={clsx(styles.panel, styles[`panel${index}`])}>
            <PanelDrawing cityKey={panel.key} city={panel.city} variant="tablet" />
            <PanelDrawing cityKey={panel.key} city={panel.city} variant="phone" />
            <span className={clsx('cx-cap', styles.caption)}>{panel.caption}</span>
            {panel.note}
          </div>
          {index < moves.length && (
            <div aria-hidden="true" className={styles.strip}>
              <span
                className={clsx('cx-cap', styles.move)}
                style={
                  {
                    '--tablet-left': STRIP_LABELS[index]?.tablet,
                    '--phone-right': STRIP_LABELS[index]?.phone,
                  } as CSSProperties
                }
              >
                {moves[index]}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
