import clsx from 'clsx';
import type { Ref } from 'react';

import { Contents, ContentsItem } from '@/shared/ui/contents';
import { ArrowRightIcon } from '@/shared/ui/icons';

import styles from './SliderContents.module.css';

export type SliderContentsEntry = {
  /** "II" */
  id: string;
  title: string;
};

type SliderContentsProps = {
  /** "Contents", "Projects I — VII", "All projects" */
  label: string;
  range: string;
  title: string;
  entries: SliderContentsEntry[];
  /** Opens the project's page: its index in `entries` */
  onOpen: (index: number) => void;
  /** The first entry, focused when the notebook goes back to the contents */
  firstEntryRef?: Ref<HTMLButtonElement>;
};

/**
 * The contents, the notebook's first page on tablets and phones (Projects page design, "pad"):
 * the head, "All projects", then one kit contents row per project — the numeral, the title, the
 * dotted leader and → — each sliding to the project's page. Rows spread over the page's height.
 */
export function SliderContents({
  label,
  range,
  title,
  entries,
  onOpen,
  firstEntryRef,
}: SliderContentsProps) {
  return (
    <>
      <div className={styles.head}>
        <span className={clsx('cx-label', styles.label)}>{label}</span>
        <span className="cx-cap">{range}</span>
      </div>
      <h3 className="cx-h3">{title}</h3>
      <Contents className={styles.list}>
        {entries.map((entry, index) => (
          <ContentsItem
            key={entry.id}
            ref={index === 0 ? firstEntryRef : undefined}
            num={entry.id}
            title={entry.title}
            end={<ArrowRightIcon />}
            onClick={() => onOpen(index)}
          />
        ))}
      </Contents>
    </>
  );
}
