import clsx from 'clsx';
import { useTranslations } from 'next-intl';

import { toRoman } from '@/shared/lib/roman';

import { CityFile } from './components/city-file';
import { CityFiles, type CityFileData } from './components/city-files';
import { CityNote, type CityNoteData } from './components/city-note';
import { PathMap } from './components/path-map';
import { PathStack } from './components/path-stack';
import styles from './MyPath.module.css';
import { cities, entryOf, moves, pathYears, yearsOf, type CityKey } from '../../model';
import { SectionHead } from '../components/section-head';

/** The figure's Italian title: decor, not translated */
const FIG_TITLE = 'Fig. 2 — Mappa dell’iter';

/** Where each note hangs: on the world map (desktops), on its country's panel (tablets, phones) */
const NOTES: Record<
  CityKey,
  {
    tilt: CityNoteData['tilt'];
    map: { x: string; y: string };
    panel: { x: string; y: string; phoneX: string; phoneY: string };
  }
> = {
  kharkiv: {
    tilt: 'left',
    map: { x: '77.5%', y: '51.39%' },
    panel: { x: '79%', y: '53.33%', phoneX: '66.67%', phoneY: '55.56%' },
  },
  dublin: {
    tilt: 'right',
    map: { x: '48.75%', y: '62.1%' },
    panel: { x: '22%', y: '50%', phoneX: '33.33%', phoneY: '5.56%' },
  },
  toronto: {
    tilt: 'slight',
    map: { x: '14.17%', y: '40.69%' },
    panel: { x: '79%', y: '6.67%', phoneX: '66.67%', phoneY: '5.56%' },
  },
};

/**
 * Fol. 03.1, My Path (About page design, section 3.1): the moves Ukraine → Ireland → Canada with
 * a note pinned by each country; a note opens the country's file.
 * - Desktops: Fig. 2, the world map with the route and the notes over it, then the legend.
 * - Tablets and phones: the countries as panels, newest on top, one thread through the cities.
 * CSS shows one figure or the other; both hold the same notes. Years and jobs come from
 * `entities/experience`.
 */
export function MyPath() {
  const t = useTranslations('aboutPage.path');
  const tExperience = useTranslations('experience');
  const path = pathYears();
  const lastIndex = cities.length - 1;
  const route = moves();

  const countries = cities.map((city) => t(`countries.${city.country}`));
  const summary = t('legend.summary', { count: cities.length, first: path.first, last: path.last });
  const mapLabel = t('mapLabel', { route: countries.join(' → ') });

  const notes: CityNoteData[] = cities.map((city, index) => {
    const { first, last } = yearsOf(city);
    const roles = city.roles.map(entryOf);
    return {
      index,
      loc: t('note.loc', { num: toRoman(index + 1) }),
      years: `${first} — ${index === lastIndex ? t('note.now') : last}`,
      country: countries[index]!,
      summary:
        roles.length === 1
          ? `${roles[0]!.company} · ${tExperience(`${roles[0]!.id}.role`)}`
          : `${roles.map((role) => role.company).join(', ')} · ${t('note.roles', { count: roles.length })}`,
      open: t('note.open'),
      tilt: NOTES[city.key].tilt,
    };
  });

  const files: CityFileData[] = cities.map((city, index) => {
    const num = toRoman(index + 1);
    return {
      label: t('file.label', { num, city: t(`cities.${city.key}.name`), coords: city.coords }),
      title: countries[index]!,
      body: <CityFile city={city} num={num} years={notes[index]!.years} />,
    };
  });

  const labels = Object.fromEntries(
    cities.map((city, index) => [
      city.key,
      `${toRoman(index + 1)} · ${countries[index]!.toUpperCase()}`,
    ]),
  ) as Record<CityKey, string>;

  // The panels, newest on top, and the moves between them
  const newestFirst = cities.map((city, index) => ({ city, index })).reverse();

  return (
    <section id="path" aria-labelledby="path-title" className={styles.section}>
      <SectionHead
        folio={t('folio')}
        title={t('title')}
        titleId="path-title"
        sheet={t('sheet', { first: path.first, last: path.last })}
      />

      <div className={styles.body}>
        <CityFiles
          files={files}
          labels={{
            close: t('file.close'),
            others: t('file.others'),
            start: t('file.start'),
            now: t('file.now'),
            allProjects: t('file.allProjects'),
          }}
        >
          {/* Desktops: the world map */}
          <figure aria-label={mapLabel} className={clsx(styles.figure, styles.forMap)}>
            <div className={styles.figHead}>
              <span aria-hidden="true" className="cx-label">
                {FIG_TITLE}
              </span>
              <span className="cx-cap">{t('route', { route: countries.join(' → ') })}</span>
            </div>
            <div className={styles.plate}>
              <div className={styles.board}>
                <PathMap labels={labels} moves={route} />
                {notes.map((note, index) => (
                  <CityNote
                    key={note.loc}
                    note={note}
                    placement={{ on: 'map', ...NOTES[cities[index]!.key].map }}
                  />
                ))}
              </div>
            </div>
            <figcaption className={styles.legend}>
              <span className={styles.keys}>
                <span className={styles.key}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14">
                    <circle cx="7" cy="7" r="4" className={styles.keyDot} />
                  </svg>
                  <span className="cx-note">{t('legend.country')}</span>
                </span>
                <span className={styles.key}>
                  <svg aria-hidden="true" width="28" height="10" viewBox="0 0 28 10">
                    <path d="M1 5h24" className={styles.keyRoute} />
                    <path d="M21 1l4 4-4 4" className={styles.keyArrow} />
                  </svg>
                  <span className="cx-note">{t('legend.move')}</span>
                </span>
                <span className={styles.key}>
                  <svg aria-hidden="true" width="28" height="10" viewBox="0 0 28 10">
                    <path d="M1 5h26" className={styles.keyCoast} />
                  </svg>
                  <span className="cx-note">{t('legend.coast')}</span>
                </span>
                <span className={styles.key}>
                  <svg aria-hidden="true" width="28" height="10" viewBox="0 0 28 10">
                    <path d="M1 5h26" className={styles.keyBorder} />
                  </svg>
                  <span className="cx-note">{t('legend.border')}</span>
                </span>
              </span>
              <span className="cx-cap">{summary}</span>
            </figcaption>
          </figure>

          {/* Tablets and phones: the country panels, newest on top */}
          <figure aria-label={mapLabel} className={clsx(styles.figure, styles.forStack)}>
            <div className={styles.figHead}>
              <span aria-hidden="true" className="cx-label">
                {FIG_TITLE}
              </span>
              <span className="cx-cap">{[...countries].reverse().join(' ← ')}</span>
            </div>
            <PathStack
              panels={newestFirst.map(({ city, index }) => ({
                key: city.key,
                city: t(`cities.${city.key}.name`).toUpperCase(),
                caption: `${notes[index]!.loc} · ${city.coords}`,
                note: (
                  <CityNote
                    note={notes[index]!}
                    placement={{ on: 'panel', ...NOTES[city.key].panel }}
                  />
                ),
              }))}
              moves={[...route].reverse().map(({ year, km }) => `↑ ${year} · ${km} KM`)}
            />
            <figcaption className={styles.stackCaption}>
              <span className="cx-note">{t('stackNote')}</span>
              <span className="cx-cap">{summary}</span>
            </figcaption>
          </figure>
        </CityFiles>
      </div>
    </section>
  );
}
