import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

export type ContentsProps = ComponentPropsWithRef<'ol'>;

/**
 * A contents page's list (DESIGN.md §6, not on the kit sheets): every row shares its columns, so
 * the numbers, the titles and the ends line up — number · title and its dotted leader · end.
 *
 * @example
 * <Contents>
 *   <ContentsItem num="Project II" title="Life Focus Tree" end="fol. 3v" onClick={open} />
 * </Contents>
 */
export function Contents({ className, ...props }: ContentsProps) {
  return <ol className={clsx('cx-toc', className)} {...props} />;
}

export type ContentsItemProps = Omit<ComponentPropsWithRef<'button'>, 'children' | 'title'> & {
  /** "Project II", "II": mono, sanguine; part of the row's name */
  num: ReactNode;
  title: ReactNode;
  /** Decor at the end of the leader: a folio ("fol. 3v") or an arrow icon; hidden from readers */
  end?: ReactNode;
};

/**
 * One row of the contents: a button that opens its entry in place (turns the notebook's page).
 * Flat: hover fills `--sunk`, press `--sunk-2`; the arrow at the end moves on hover.
 */
export function ContentsItem({ num, title, end, className, ...props }: ContentsItemProps) {
  return (
    <li>
      <button type="button" className={clsx('cx-toc-item', className)} {...props}>
        <span className="cx-toc-num">{num}</span>
        {/* A space in the accessible name ("Project II Life Focus Tree"); the grid ignores it */}{' '}
        <span className="cx-toc-main">
          <span className="cx-toc-title">{title}</span>
          <span aria-hidden="true" className="cx-toc-leader" />
        </span>
        {end != null && (
          <span aria-hidden="true" className="cx-toc-end">
            {end}
          </span>
        )}
      </button>
    </li>
  );
}
