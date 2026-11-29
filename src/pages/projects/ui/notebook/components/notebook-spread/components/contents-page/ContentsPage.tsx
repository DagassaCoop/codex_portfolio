import clsx from 'clsx';
import type { Ref } from 'react';

import { Contents, ContentsItem } from '@/shared/ui/contents';

import styles from './ContentsPage.module.css';

export type ContentsEntry = {
  /** "Project II" */
  tag: string;
  title: string;
  /** Where the project's spread starts: "fol. 3v" (decor) */
  folio: string;
};

type ContentsPageProps = {
  /** "Contents", "Projects I — VII" */
  label: string;
  range: string;
  entries: ContentsEntry[];
  /** Opens the project's spread: its index in `entries` */
  onOpen: (index: number) => void;
  /** The first entry, focused when the notebook turns back to the contents */
  firstEntryRef?: Ref<HTMLButtonElement>;
};

/**
 * The contents, the notebook's first left page (Projects page design, Fol. 02.1): one kit
 * contents row per project — "Project II", the title, the dotted leader and the folio — each
 * turning to its spread.
 */
export function ContentsPage({ label, range, entries, onOpen, firstEntryRef }: ContentsPageProps) {
  return (
    <>
      <div className={styles.head}>
        <span className={clsx('cx-label', styles.label)}>{label}</span>
        <span className="cx-cap">{range}</span>
      </div>
      <Contents>
        {entries.map((entry, index) => (
          <ContentsItem
            key={entry.tag}
            ref={index === 0 ? firstEntryRef : undefined}
            num={entry.tag}
            title={entry.title}
            end={entry.folio}
            onClick={() => onOpen(index)}
          />
        ))}
      </Contents>
    </>
  );
}
