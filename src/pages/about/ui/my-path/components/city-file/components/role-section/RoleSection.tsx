import clsx from 'clsx';
import { useLocale, useTranslations } from 'next-intl';

import { formatPeriod, type Experience } from '@/entities/experience';
import { Badge } from '@/shared/ui/badge';
import { BadgeList } from '@/shared/ui/badge-list';

import styles from './RoleSection.module.css';
import { formatLength } from '../../../../../../lib';

type RoleSectionProps = {
  entry: Experience;
  /** "01" */
  number: string;
  /** Add the place to the dates (a city with several jobs: Toronto, Mississauga) */
  withPlace: boolean;
};

/**
 * A job in a city's file (About page design): "01 · Contract, full-time · On-site", the company
 * (h4), the role, the dates and length, what was done, the stack.
 */
export function RoleSection({ entry, number, withPlace }: RoleSectionProps) {
  const locale = useLocale();
  const t = useTranslations('home.experience');
  const tEntry = useTranslations(`experience.${entry.id}`);
  const points = tEntry.raw('points') as string[];

  const kind = [
    number,
    'employment' in entry && t(`employment.${entry.employment}`),
    'format' in entry && t(`format.${entry.format}`),
  ]
    .filter(Boolean)
    .join(' · ');
  const dates = [formatPeriod(entry, locale), formatLength(entry, t), withPlace && entry.location]
    .filter(Boolean)
    .join(' · ');

  return (
    <section className={styles.role}>
      <span className={clsx('cx-label', styles.kind)}>{kind}</span>
      <h4 className="cx-h4">{entry.company}</h4>
      <span className="cx-small">{tEntry('role')}</span>
      <span className="cx-cap">{dates}</span>
      {points.length > 0 && (
        <ul className={styles.points}>
          {points.map((point) => (
            <li key={point} className="cx-small">
              {point}
            </li>
          ))}
        </ul>
      )}
      {entry.stack.length > 0 && (
        <BadgeList collapse={false} className={styles.stack}>
          {entry.stack.map((name) => (
            <Badge key={name}>{name}</Badge>
          ))}
        </BadgeList>
      )}
    </section>
  );
}
