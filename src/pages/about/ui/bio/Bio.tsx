import clsx from 'clsx';
import { useTranslations } from 'next-intl';

import { siteConfig } from '@/shared/config';
import { Badge } from '@/shared/ui/badge';
import { buttonClassName } from '@/shared/ui/button';
import { Dimension } from '@/shared/ui/separator';
import { PageIntro } from '@/widgets/page-intro';

import styles from './Bio.module.css';
import { Facts } from './components/facts';
import { Portrait } from './components/portrait';

/** Italian marginalia, part of the drawing layer: not translated (context/SITEMAP.md) */
const MARGINALIA = '— chi costruisce le fondamenta.';

/**
 * Fol. 03, about the author (About page design, section 3.0), in the shared page intro: under the
 * h1 the name and role as a dimension, the lead and two paragraphs, the facts, availability and
 * the CV; the portrait beside them. (No Primary here: the header's "Let's talk" is the screen's
 * one Primary, DESIGN.md §0.6.)
 */
export function Bio() {
  const t = useTranslations('aboutPage.intro');
  const { author, available, links, stack } = siteConfig;
  const body = t.raw('body') as string[];

  return (
    <PageIntro
      titleId="about-title"
      folio={t('folio')}
      sheet={t('sheet')}
      breadcrumb={{
        label: t('breadcrumb.label'),
        items: [{ label: t('breadcrumb.root'), href: '/' }, { label: t('breadcrumb.current') }],
      }}
      title={t('title')}
      aside={<Portrait />}
    >
      <Dimension className={styles.measure}>
        {t('dimension', { name: author.name }).toUpperCase()}
      </Dimension>
      <p className={clsx('cx-lead', styles.measure)}>{t('lead')}</p>
      {body.map((paragraph) => (
        <p key={paragraph} className={clsx('cx-body', styles.measure)}>
          {paragraph}
        </p>
      ))}

      <Facts
        className={styles.measure}
        label={t('facts.label')}
        items={[
          {
            key: 'based',
            label: t('facts.based.label'),
            value: t('facts.based.value'),
            large: true,
          },
          {
            key: 'experience',
            label: t('facts.experience.label'),
            value: t('facts.experience.value'),
            large: true,
          },
          { key: 'stack', label: t('facts.stack.label'), value: stack.main.join(' · ') },
          {
            key: 'education',
            label: t('facts.education.label'),
            value: t('facts.education.value'),
          },
        ]}
      />

      <div className={clsx('cx-inline', styles.actions)}>
        {available ? (
          <Badge tone="success" dot="pulse">
            {t('available')}
          </Badge>
        ) : (
          <Badge dot>{t('unavailable')}</Badge>
        )}
        <a href={links.cv} download className={buttonClassName({ variant: 'mono' })}>
          {t('cv')}
          <span aria-hidden="true">↓</span>
        </a>
      </div>

      <span aria-hidden="true" className="cx-marg">
        {MARGINALIA}
      </span>
    </PageIntro>
  );
}
