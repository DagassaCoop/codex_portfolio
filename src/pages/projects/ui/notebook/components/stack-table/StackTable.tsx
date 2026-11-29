import clsx from 'clsx';
import { useTranslations } from 'next-intl';

import type { ProjectSlug } from '@/entities/project';
import { Badge } from '@/shared/ui/badge';
import { BadgeList } from '@/shared/ui/badge-list';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table';

import { readStack } from './readStack';
import styles from './StackTable.module.css';

type StackTableProps = {
  slug: ProjectSlug;
  /** `fill`: grows to the bottom of a notebook page; the dialog leaves it at its own height */
  fill?: boolean;
};

/**
 * A project's stack (Projects page design, Fol. 02.1) as the kit's spec sheet table: the head
 * "Stack" and the number of technologies, then a row per group, its caption and its badges.
 */
export function StackTable({ slug, fill = false }: StackTableProps) {
  const t = useTranslations('projectsPage.notebook.project');
  const tProjects = useTranslations('projects');
  const stack = readStack(tProjects, slug);
  const count = stack.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <Table wrapClassName={clsx(fill && styles.fill)}>
      <TableHead>
        <TableRow>
          <TableHeader>{t('stack')}</TableHeader>
          <TableHeader numeric>
            {t('stackCount', { count: String(count).padStart(2, '0') })}
          </TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {stack.map((group) => (
          <TableRow key={group.label}>
            <TableCell className={styles.groupLabel}>
              <span className="cx-cap">{group.label}</span>
            </TableCell>
            <TableCell>
              <BadgeList collapse={false}>
                {group.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </BadgeList>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
