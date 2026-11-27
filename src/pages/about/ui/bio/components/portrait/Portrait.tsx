import clsx from 'clsx';
import { useTranslations } from 'next-intl';

import { siteConfig } from '@/shared/config';
import { AspectRatio } from '@/shared/ui/aspect-ratio';

import styles from './Portrait.module.css';

/** The plate's Italian note and the photo's year: decor, not translated */
const PLATE_NOTE = 'Ritratto · 4 : 5';
const PHOTO_YEAR = 2026;

const CORNERS = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'] as const;

/**
 * The author's portrait (About page design): "Fig. 1" over a 4:5 frame with crop marks at its
 * corners, the caption under a line.
 *
 * TODO(content): the photo. Until it comes the frame shows the kit's hatched placeholder, hidden
 * from screen readers; the photo goes in as `next/image` with `fill` and an `alt`.
 */
export function Portrait() {
  const t = useTranslations('aboutPage.intro');

  return (
    <figure className={styles.portrait}>
      <div className={styles.head}>
        <span className="cx-label">{t('photo.fig')}</span>
        <span aria-hidden="true" className="cx-cap">
          {PLATE_NOTE}
        </span>
      </div>
      <div className={styles.plate}>
        {CORNERS.map((corner) => (
          <span key={corner} aria-hidden="true" className={clsx(styles.corner, styles[corner])} />
        ))}
        <AspectRatio ratio={4 / 5} label="4 : 5" aria-hidden="true" className={styles.frame} />
      </div>
      <figcaption className={styles.caption}>
        <span className="cx-note">{t('photo.caption', { name: siteConfig.author.name })}</span>
        <span className="cx-cap">{PHOTO_YEAR}</span>
      </figcaption>
    </figure>
  );
}
