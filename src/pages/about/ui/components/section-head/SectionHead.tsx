import clsx from 'clsx';
import type { ReactNode } from 'react';

import styles from './SectionHead.module.css';

type SectionHeadProps = {
  /** "Fol. 03.2" */
  folio: ReactNode;
  /** The section's h2; its id names the section (`aria-labelledby`) */
  title: ReactNode;
  titleId: string;
  /** The caption at the end: "Instrumenta · 40 tools" */
  sheet: ReactNode;
};

/**
 * An About section's head (About page design, sections 3.1–3.3): the folio, the h2, the caption at
 * the end of the line; they wrap on narrow screens.
 */
export function SectionHead({ folio, title, titleId, sheet }: SectionHeadProps) {
  return (
    <div className={styles.head}>
      <span className={clsx('cx-label', styles.folio)}>{folio}</span>
      <h2 id={titleId} className="cx-h2">
        {title}
      </h2>
      <span className={clsx('cx-cap', styles.sheet)}>{sheet}</span>
    </div>
  );
}
