import clsx from 'clsx';
import { useTranslations } from 'next-intl';

import { Badge } from '@/shared/ui/badge';
import { Item, ItemList } from '@/shared/ui/item';

import styles from './Toolbox.module.css';
import { toolbox } from '../../model';
import { SectionHead } from '../components/section-head';

/**
 * Fol. 03.2, Toolbox (About page design, section 3.2): every tool, by kind — one "drawer" per kind,
 * a kit Item in the columns layout: the letter (decor), the kind (h4), the tools as badges (under
 * the kind on phones). Counts come from the data.
 */
export function Toolbox() {
  const t = useTranslations('aboutPage.toolbox');
  const count = toolbox.reduce((sum, drawer) => sum + drawer.tools.length, 0);

  return (
    <section id="toolbox" aria-labelledby="toolbox-title" className={styles.section}>
      <SectionHead
        folio={t('folio')}
        title={t('title')}
        titleId="toolbox-title"
        sheet={t('sheet', { count })}
      />

      <div className={styles.body}>
        <div className={styles.listHead}>
          <h3 className={clsx('cx-label', styles.listTitle)}>
            {t('drawers', { count: toolbox.length })}
          </h3>
          <span className="cx-cap">{t('note')}</span>
        </div>

        <ItemList>
          {toolbox.map(({ kind, letter, tools }) => (
            <Item
              key={kind}
              layout="columns"
              num={<span aria-hidden="true">{letter}</span>}
              title={t(`kinds.${kind}`)}
              titleAs="h4"
              meta={tools.map((tool) => (
                <Badge key={tool}>{tool}</Badge>
              ))}
            />
          ))}
        </ItemList>
      </div>
    </section>
  );
}
