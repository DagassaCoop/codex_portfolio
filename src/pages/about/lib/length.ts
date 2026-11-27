import { duration, type Experience } from '@/entities/experience';

type UnitFormatter = (key: 'years' | 'months', values: { count: number }) => string;

/**
 * How long an entry lasted, as the timeline writes it: "1 yr 3 mos", "4 yrs".
 * `t` is `home.experience`, which holds the units.
 */
export function formatLength(entry: Experience, t: UnitFormatter): string {
  const { years, months } = duration(entry);
  return [years > 0 && t('years', { count: years }), months > 0 && t('months', { count: months })]
    .filter(Boolean)
    .join(' ');
}
