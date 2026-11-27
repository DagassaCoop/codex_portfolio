import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import type { Locale } from '@/shared/i18n';

import { Bio } from './bio';
import { Education } from './education';
import { MyPath } from './my-path';
import { Toolbox } from './toolbox';

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'aboutPage.meta' });

  return { title: t('title') };
}

/**
 * About (`/[locale]/about`, About page design): Fol. 03, the author's biography and portrait;
 * then My Path (Fol. 03.1), the map of the moves with a file per country; Toolbox (Fol. 03.2);
 * Education (Fol. 03.3), the degree and the certificates. The contact section follows from the
 * layout.
 */
export function AboutPage({ params }: AboutPageProps) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);

  return (
    <>
      <Bio />
      <MyPath />
      <Toolbox />
      <Education />
    </>
  );
}
