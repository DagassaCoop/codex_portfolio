import clsx from 'clsx';
import type { ComponentProps, ComponentPropsWithRef, ReactNode } from 'react';

import { Link } from '@/shared/i18n';

type LinkHref = ComponentProps<typeof Link>['href'];

export type ItemListProps = ComponentPropsWithRef<'div'>;

/** The framed list that holds `Item` rows (Work page, list mode) */
export function ItemList({ className, ...props }: ItemListProps) {
  return <div className={clsx('cx-items', className)} {...props} />;
}

/**
 * - `stack` (default): number · title with the badges under it · end — the kit's list row.
 * - `columns`: number · title in its own 170px column · the badges beside it · end; on phones the
 *   badges go under the title (a drawer of tools, About page).
 */
export type ItemLayout = 'stack' | 'columns';

export type ItemProps = {
  /** Internal path. Turns the row into a locale-aware link with the ↗ arrow. */
  href?: LinkHref;
  /** Roman tavola number in the square: "III" */
  num: ReactNode;
  title: ReactNode;
  /** The title's element: a span (default), or a heading where the row heads its own content */
  titleAs?: 'span' | 'h3' | 'h4';
  /** Badges (or a line of text) under the title, or beside it with `layout="columns"` */
  meta?: ReactNode;
  /** Right column, usually the year: "2025—"; or an action (a button) in a row that is not a link */
  end?: ReactNode;
  layout?: ItemLayout;
  /** "In progress": muted, hatched number, no interaction. Ignored when `href` is set. */
  disabled?: boolean;
  className?: string;
};

/**
 * One row in the kit's item frame (DESIGN.md §6): number · title + badges · year ↗.
 *
 * With `href` the row is a link and reacts to hover and press. Without it the row is static (no
 * hover, `data-static`): a record that may hold its own action in `end`.
 *
 * @example
 * <ItemList>
 *   <Item href="/work/innopharma-migration" num="III" title="AngularJS → Vue migration"
 *     meta={<Badge>Vue</Badge>} end="2023" />
 *   <Item layout="columns" num="A" title="Languages" titleAs="h4"
 *     meta={<><Badge>TypeScript</Badge><Badge>CSS</Badge></>} />
 * </ItemList>
 */
export function Item({
  href,
  num,
  title,
  titleAs: Title = 'span',
  meta,
  end,
  layout = 'stack',
  disabled,
  className,
}: ItemProps) {
  const isLink = href != null;
  const titleNode = <Title className="cx-item-title">{title}</Title>;
  const metaNode = meta != null && <span className="cx-item-meta">{meta}</span>;
  const endNode = (end != null || isLink) && (
    <span className="cx-item-end">
      {end}
      {isLink && (
        <small>
          <span className="cx-item-arrow" aria-hidden="true">
            ↗
          </span>
        </small>
      )}
    </span>
  );

  const content = (
    <>
      <span className="cx-item-num">{num}</span>
      {layout === 'columns' ? (
        <>
          {titleNode}
          {metaNode}
        </>
      ) : (
        <span>
          {titleNode}
          {metaNode}
        </span>
      )}
      {endNode}
    </>
  );
  const classes = clsx('cx-item', layout === 'columns' && 'cx-item--columns', className);

  if (isLink) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <div
      className={classes}
      data-disabled={disabled || undefined}
      data-static={!disabled || undefined}
    >
      {content}
    </div>
  );
}
