import clsx from 'clsx';

import styles from './Facts.module.css';

export type FactsItem = {
  key: string;
  /** "Based in" */
  label: string;
  /** "Toronto, ON · Canada" */
  value: string;
  /** Drawn as the kit's h4 (the first row); the rest as small body text */
  large?: boolean;
};

type FactsProps = {
  /** Names the list for screen readers: "In brief" */
  label: string;
  items: FactsItem[];
  className?: string;
};

/**
 * The author's facts (About page design): a framed surface table of captions and values, two by
 * two; one column on phones. A description list.
 */
export function Facts({ label, items, className }: FactsProps) {
  return (
    <dl aria-label={label} className={clsx(styles.facts, className)}>
      {items.map(({ key, label: caption, value, large }) => (
        <div key={key} className={styles.cell}>
          <dt className="cx-cap">{caption}</dt>
          <dd className={clsx(large ? 'cx-h4' : 'cx-small', styles.value)}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
