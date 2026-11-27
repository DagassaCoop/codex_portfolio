'use client';

import clsx from 'clsx';
import type { CSSProperties } from 'react';

import styles from './CityNote.module.css';
import { useOpenCityFile } from '../city-files';

export type CityNoteData = {
  /** The city's index in path order: the file it opens */
  index: number;
  /** "Loc. I", "2018 — 2022", "Ukraine", "Design Studio Goracio · Frontend Developer" */
  loc: string;
  years: string;
  country: string;
  summary: string;
  /** "Open the file" */
  open: string;
  /** Each note hangs a little askew, as pinned by hand */
  tilt: 'left' | 'right' | 'slight';
};

/**
 * Where the note hangs, in % of its board: on the world map (desktops), or on its country's panel
 * (tablets, and phones where the panel is taller).
 */
export type NotePlacement =
  | { on: 'map'; x: string; y: string }
  | { on: 'panel'; x: string; y: string; phoneX: string; phoneY: string };

type CityNoteProps = {
  note: CityNoteData;
  placement: NotePlacement;
};

/**
 * A note pinned to My Path (About page design, "detective board"): a sanguine pin, the place's
 * number and years, the country, what was done there, "Open the file →". A button that opens the
 * city's file. It reacts as a kit link card (lifts on hover, presses down) and straightens.
 */
export function CityNote({ note, placement }: CityNoteProps) {
  const openFile = useOpenCityFile();
  const position =
    placement.on === 'map'
      ? { '--x': placement.x, '--y': placement.y }
      : {
          '--x': placement.x,
          '--y': placement.y,
          '--phone-x': placement.phoneX,
          '--phone-y': placement.phoneY,
        };

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={clsx(
        styles.note,
        styles[note.tilt],
        placement.on === 'map' ? styles.onMap : styles.onPanel,
      )}
      style={position as CSSProperties}
      onClick={() => openFile(note.index)}
    >
      <span aria-hidden="true" className={styles.pin} />
      <span className={styles.head}>
        <span className={clsx('cx-label', styles.loc)}>{note.loc}</span>
        <span className="cx-cap">{note.years}</span>
      </span>
      <span className="cx-h3">{note.country}</span>
      <span className="cx-note">{note.summary}</span>
      <span className={clsx('cx-cap', styles.foot)}>
        <span>{note.open}</span>
        <span aria-hidden="true">→</span>
      </span>
    </button>
  );
}
