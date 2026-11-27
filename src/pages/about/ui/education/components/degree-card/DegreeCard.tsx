import clsx from 'clsx';
import { useTranslations } from 'next-intl';

import styles from './DegreeCard.module.css';
import { formatLength } from '../../../../lib';
import { entryOf } from '../../../../model';

/** The degree's abbreviation, drawn in outline behind the card's corner (decor) */
const DEGREE_MARK = 'BSc';

type DegreeCardProps = {
  className?: string;
};

/**
 * The degree (About page design, Education): "Degree" and its years over a card — "Bachelor of
 * Science", the field (h4), the school and its full name, then years, length and place. The years
 * and length come from the `khpi` experience entry.
 */
export function DegreeCard({ className }: DegreeCardProps) {
  const t = useTranslations('aboutPage.education.degree');
  const tUnits = useTranslations('home.experience');
  const entry = entryOf('khpi');
  const years = `${entry.start.year} — ${entry.end.year}`;

  return (
    <div className={clsx(styles.degree, className)}>
      <div className={styles.head}>
        <h3 className={clsx('cx-label', styles.title)}>{t('label')}</h3>
        <span className="cx-cap">{years}</span>
      </div>
      <article className={styles.card}>
        <span aria-hidden="true" className={styles.mark}>
          {DEGREE_MARK}
        </span>
        <span className={clsx('cx-label', styles.kind)}>{t('kind')}</span>
        <h4 className={clsx('cx-h3', styles.field)}>{t('field')}</h4>
        <span className={styles.school}>
          <span className="cx-h4">{entry.company}</span>
          <span className="cx-note">{t('school')}</span>
        </span>
        <dl className={styles.facts}>
          <div className={styles.fact}>
            <dt className="cx-cap">{t('years')}</dt>
            <dd className={clsx('cx-label', styles.value)}>{years}</dd>
          </div>
          <div className={styles.fact}>
            <dt className="cx-cap">{t('length')}</dt>
            <dd className={clsx('cx-label', styles.value)}>{formatLength(entry, tUnits)}</dd>
          </div>
          <div className={styles.fact}>
            <dt className="cx-cap">{t('place')}</dt>
            <dd className={clsx('cx-label', styles.value)}>{t('placeValue')}</dd>
          </div>
        </dl>
      </article>
    </div>
  );
}
