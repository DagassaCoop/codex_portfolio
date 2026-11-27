import clsx from 'clsx';
import { useLocale, useTranslations } from 'next-intl';

import { formatPeriod } from '@/entities/experience';
import { projectHref, projects } from '@/entities/project';
import { toRoman } from '@/shared/lib/roman';
import { formatYears } from '@/shared/lib/years';
import { Item, ItemList } from '@/shared/ui/item';

import styles from './CityFile.module.css';
import { RoleSection } from './components/role-section';
import { formatLength } from '../../../../lib';
import { entryOf, type City } from '../../../../model';

type CityFileProps = {
  city: City;
  /** Its number on the path, in Roman numerals: "I" */
  num: string;
  /** "2018 — 2022", "2025 — now" */
  years: string;
};

/**
 * The body of a city's file (About page design, the My Path dialog): the years and what they were,
 * the outlined numeral; a summary; each job held there; other entries ("Also in Ukraine"); the
 * tavole made there as kit Item links to their pages in the Projects notebook. The dialog's head holds the
 * country, its foot the other countries.
 */
export function CityFile({ city, num, years }: CityFileProps) {
  const locale = useLocale();
  const t = useTranslations('aboutPage.path');
  const tUnits = useTranslations('home.experience');
  const tExperience = useTranslations('experience');
  const tProjects = useTranslations('projects');

  const country = t(`countries.${city.country}`);
  const span = t(`cities.${city.key}.span`, {
    length: formatLength(entryOf(city.roles[0]), tUnits),
    roles: t('note.roles', { count: city.roles.length }),
  });
  const tavole = projects.filter(
    (project) => 'country' in project && project.country === city.country,
  );

  return (
    <>
      <div className={styles.head}>
        <span className="cx-cap">{`${years} · ${span}`}</span>
        <span aria-hidden="true" className={styles.numeral}>
          {num}
        </span>
      </div>
      <p className="cx-body">{t(`cities.${city.key}.summary`)}</p>

      <div className={styles.sections}>
        {city.roles.map((id, index) => (
          <RoleSection
            key={id}
            entry={entryOf(id)}
            number={String(index + 1).padStart(2, '0')}
            withPlace={city.roles.length > 1}
          />
        ))}

        {city.also.length > 0 && (
          <section className={styles.section}>
            <h4 className={clsx('cx-label', styles.kind)}>{t('file.also', { country })}</h4>
            <dl className={styles.also}>
              {city.also.map((id) => {
                const entry = entryOf(id);
                const text = [
                  tExperience(`${id}.role`),
                  'month' in entry.start && formatPeriod(entry, locale),
                  formatLength(entry, tUnits),
                ]
                  .filter(Boolean)
                  .join(' · ');
                return (
                  <div key={id} className={styles.alsoRow}>
                    <dt className="cx-cap">{formatYears(entry.start.year, entry.end.year)}</dt>
                    <dd className={styles.alsoBody}>
                      <span className="cx-h4">{entry.company}</span>
                      <span className="cx-note">{text}</span>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>
        )}
      </div>

      {tavole.length > 0 && (
        <div className={styles.tavole}>
          <h4 className="cx-label">{t('file.tavole')}</h4>
          <ItemList>
            {tavole.map((project) => (
              <Item
                key={project.slug}
                href={projectHref(project.tav)}
                num={toRoman(project.tav)}
                title={tProjects(`${project.slug}.title`)}
                end={formatYears(project.years[0], project.years.at(-1))}
              />
            ))}
          </ItemList>
        </div>
      )}
    </>
  );
}
