import clsx from 'clsx';
import type { ReactNode } from 'react';

import type { ButtonSize } from '@/shared/ui/button';

/**
 * - `block` (default): the kit's empty state — the compass, a title, a line of text, an action.
 * - `inline`: a note in a row of buttons, as tall as they are: "Internal product · no public link".
 */
export type EmptyLayout = 'block' | 'inline';

export type EmptyProps = {
  layout?: EmptyLayout;
  /** `inline` only: the height of the buttons beside it, 44 (`md`) or 36px (`sm`) */
  size?: ButtonSize;
  /** `block`: replaces the compass; `inline`: an optional 16px icon before the text */
  icon?: ReactNode;
  /** `block` only: the title (`.cx-h4`) and its element */
  title?: ReactNode;
  titleAs?: 'h2' | 'h3' | 'h4' | 'p';
  /** `block` only: a Secondary `sm` button, as on the kit sheet */
  action?: ReactNode;
  /** The text: `.cx-small` in a block, `.cx-cap` inline */
  children?: ReactNode;
  className?: string;
};

/**
 * Nothing here (yet) (DESIGN.md §6, kit sheet 04): a dashed `--line-strong` frame on paper.
 * Static, never interactive; its action, if any, is a button inside.
 *
 * @example
 * <Empty title="Tav. VI — in lavorazione" action={<Button variant="secondary" size="sm">Notify me</Button>}>
 *   The drawing is not finished yet.
 * </Empty>
 * <Empty layout="inline" size="sm" icon={<LockIcon />}>Internal product · no public link</Empty>
 */
export function Empty({
  layout = 'block',
  size = 'md',
  icon,
  title,
  titleAs: Title = 'p',
  action,
  children,
  className,
}: EmptyProps) {
  if (layout === 'inline') {
    return (
      <span
        className={clsx('cx-empty', 'cx-empty--inline', size === 'sm' && 'cx-empty--sm', className)}
      >
        {icon}
        <span className="cx-cap">{children}</span>
      </span>
    );
  }

  return (
    <div className={clsx('cx-empty', className)}>
      {icon ?? <EmptyCompass />}
      {title != null && <Title className="cx-h4">{title}</Title>}
      {children != null && <p className="cx-small">{children}</p>}
      {action}
    </div>
  );
}

/** The kit's 56px compass: a dashed sanguine circle, a cross, an ink centre dot (decor) */
function EmptyCompass() {
  return (
    <svg aria-hidden="true" width="56" height="56" viewBox="0 0 56 56" className="cx-empty-compass">
      <circle cx="28" cy="28" r="26" className="cx-empty-compass-circle" />
      <path d="M28 8V48M8 28H48" className="cx-empty-compass-cross" />
      <circle cx="28" cy="28" r="3" className="cx-empty-compass-dot" />
    </svg>
  );
}
