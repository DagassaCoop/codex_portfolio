import clsx from 'clsx';
import { useTranslations } from 'next-intl';

import { Certificates } from './components/certificates';
import { DegreeCard } from './components/degree-card';
import styles from './Education.module.css';
import { certificates } from '../../model';
import { SectionHead } from '../components/section-head';

/** Italian marginalia, part of the drawing layer: not translated (context/SITEMAP.md) */
const MARGINALIA = '— imparare non finisce mai.';

/**
 * Fol. 03.3, Education (About page design, section 3.3): the degree on the left; the certificates
 * on the right, each opening its scan in a dialog. One column on tablets.
 */
export function Education() {
  const t = useTranslations('aboutPage.education');
  const tCerts = useTranslations('aboutPage.education.certificates');

  return (
    <section id="education" aria-labelledby="education-title" className={styles.section}>
      <SectionHead
        folio={t('folio')}
        title={t('title')}
        titleId="education-title"
        sheet={t('sheet')}
      />

      <div className={styles.grid}>
        <DegreeCard className={styles.degree} />

        <div className={styles.certificates}>
          <div className={styles.columnHead}>
            <h3 className={clsx('cx-label', styles.columnTitle)}>{tCerts('label')}</h3>
            <span className="cx-cap">{String(certificates.length).padStart(2, '0')}</span>
          </div>
          <Certificates
            items={certificates.map((certificate, index) => {
              const num = String(index + 1).padStart(2, '0');
              return {
                num,
                ...certificate,
                meta: tCerts('meta', { issuer: certificate.issuer, year: certificate.year }),
                verifyLabel: tCerts('verifyLabel', { num, name: certificate.name }),
                fileLabel: `${tCerts('file.label', { num })} · ${certificate.issuer} · ${certificate.year}`,
                caption: tCerts('file.caption', {
                  name: certificate.name,
                  issuer: certificate.issuer,
                }),
              };
            })}
            labels={{
              verify: tCerts('verify'),
              close: tCerts('file.close'),
              others: tCerts('file.others'),
              prev: tCerts('file.prev'),
              next: tCerts('file.next'),
              online: tCerts('file.online'),
            }}
          />
          <span aria-hidden="true" className="cx-marg">
            {MARGINALIA}
          </span>
        </div>
      </div>
    </section>
  );
}
