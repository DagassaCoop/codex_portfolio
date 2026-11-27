import clsx from 'clsx';
import type { ReactNode } from 'react';

import { Breadcrumb, type BreadcrumbItem } from '@/shared/ui/breadcrumb';

import styles from './PageIntro.module.css';

type PageIntroProps = {
  /** The h1's id: it names the section */
  titleId: string;
  /** "Fol. 03", "Auctor · About the author" */
  folio: ReactNode;
  sheet: ReactNode;
  /** The breadcrumb's name ("Breadcrumb") and items, the last one the current page */
  breadcrumb: { label: string; items: BreadcrumbItem[] };
  /** The page's h1: "About" */
  title: ReactNode;
  /** The text column under the h1 (columns 1–7) */
  children: ReactNode;
  /** Beside the text (columns 9–12): a legend, a portrait */
  aside?: ReactNode;
};

/**
 * The first section of an inner page (Projects and About page designs, Fol. 02 / Fol. 03): the
 * sheet's 40px grid behind; the folio row with the breadcrumb; the h1 drawn at 128px (96 on
 * tablets, 64 on phones) over the text column, and an aside on the right. One column on tablets.
 */
export function PageIntro({
  titleId,
  folio,
  sheet,
  breadcrumb,
  title,
  children,
  aside,
}: PageIntroProps) {
  return (
    <section id="top" aria-labelledby={titleId} className={styles.intro}>
      <div className={styles.top}>
        <div className={styles.folio}>
          <span className={clsx('cx-label', styles.folioNumber)}>{folio}</span>
          <span className="cx-cap">{sheet}</span>
        </div>
        <Breadcrumb aria-label={breadcrumb.label} items={breadcrumb.items} />
      </div>

      <div className={styles.grid}>
        <div className={styles.text}>
          <h1 id={titleId} className={clsx('cx-display', styles.title)}>
            {title}
          </h1>
          {children}
        </div>
        {aside != null && <div className={styles.aside}>{aside}</div>}
      </div>
    </section>
  );
}
