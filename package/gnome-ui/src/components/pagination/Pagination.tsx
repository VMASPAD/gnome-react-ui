'use client';
import * as React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { Button } from '../button';
import type { ButtonProps } from '../button';
import { cn } from '../../lib/cn';
import { resolveClassName } from '../utils/resolveClassName';
import type { BaseUIComponentProps } from '../utils/types';
import { useStyledElement } from '../utils/useStyledElement';

/* ─── Types ────────────────────────────────────────────────────────────────── */

/** Parts without visual variants have an empty state. */
export interface PaginationPartState {}

export interface PaginationButtonState {
  /** Whether the button represents the current page. Reflected as `data-active`. */
  active: boolean;
  /** Whether the button ignores user interaction. Reflected as `data-disabled`. */
  disabled: boolean;
}

export interface PaginationProps extends BaseUIComponentProps<'nav', PaginationPartState> {}
export interface PaginationContentProps extends BaseUIComponentProps<'ul', PaginationPartState> {}
export interface PaginationItemProps extends BaseUIComponentProps<'li', PaginationPartState> {}

export interface PaginationButtonProps extends Omit<ButtonProps, 'className'> {
  /**
   * CSS class applied to the element, or a function that returns a class based on the state.
   */
  className?: string | ((state: PaginationButtonState) => string | undefined) | undefined;
  /**
   * Whether this button represents the currently active page. Sets `aria-current="page"`.
   * @default false
   */
  active?: boolean | undefined;
}

export interface PaginationPreviousProps extends PaginationButtonProps {}
export interface PaginationNextProps extends PaginationButtonProps {}

export interface PaginationEllipsisProps
  extends BaseUIComponentProps<'span', PaginationPartState> {
  /**
   * Accessible text announced for the skipped pages.
   * @default 'More pages'
   */
  label?: string | undefined;
}

const EMPTY_STATE: PaginationPartState = {};

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

/* ─── Pagination ───────────────────────────────────────────────────────────── */

/**
 * Root pagination navigation wrapper.
 * Renders a `<nav>` landmark with `aria-label="pagination"` (override it with `aria-label`
 * to localize it or to tell several paginations apart).
 *
 * @example
 * ```tsx
 * <Pagination>
 *   <PaginationContent>
 *     <PaginationItem><PaginationPrevious disabled /></PaginationItem>
 *     <PaginationItem><PaginationButton active>1</PaginationButton></PaginationItem>
 *     <PaginationItem><PaginationButton>2</PaginationButton></PaginationItem>
 *     <PaginationItem><PaginationNext /></PaginationItem>
 *   </PaginationContent>
 * </Pagination>
 * ```
 */
export const Pagination = React.forwardRef<HTMLElement, Pagination.Props>(function Pagination(
  { render, className, style, ...elementProps },
  forwardedRef,
) {
  return useStyledElement('nav', { render, className, style }, {
    baseClassName: 'mx-auto flex w-full justify-center',
    state: EMPTY_STATE,
    ref: forwardedRef,
    props: { 'aria-label': 'pagination', ...elementProps },
  });
});
Pagination.displayName = 'Pagination';

/* ─── PaginationContent ────────────────────────────────────────────────────── */

/**
 * Flex list that holds pagination items.
 * Renders a `<ul>` element.
 */
export const PaginationContent = React.forwardRef<HTMLUListElement, PaginationContentProps>(
  function PaginationContent({ render, className, style, ...elementProps }, forwardedRef) {
    return useStyledElement('ul', { render, className, style }, {
      baseClassName: 'flex flex-row items-center gap-1',
      state: EMPTY_STATE,
      ref: forwardedRef,
      props: elementProps,
    });
  },
);
PaginationContent.displayName = 'PaginationContent';

/* ─── PaginationItem ───────────────────────────────────────────────────────── */

/**
 * A list item wrapping a pagination button or element.
 * Renders an `<li>` element.
 */
export const PaginationItem = React.forwardRef<HTMLLIElement, PaginationItemProps>(
  function PaginationItem({ render, className, style, ...elementProps }, forwardedRef) {
    return useStyledElement('li', { render, className, style }, {
      baseClassName: '',
      state: EMPTY_STATE,
      ref: forwardedRef,
      props: elementProps,
    });
  },
);
PaginationItem.displayName = 'PaginationItem';

/* ─── Internal: shared button ──────────────────────────────────────────────── */

const PaginationControl = React.forwardRef<
  HTMLButtonElement,
  PaginationButtonProps & { baseClassName: string }
>(function PaginationControl(
  { baseClassName, active = false, className, disabled = false, ...elementProps },
  forwardedRef,
) {
  const state: PaginationButtonState = { active, disabled };

  return (
    <Button
      {...elementProps}
      ref={forwardedRef}
      disabled={disabled}
      aria-current={active ? 'page' : undefined}
      data-active={active ? '' : undefined}
      className={cn(
        baseClassName,
        focusRing,
        'disabled:pointer-events-none disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        resolveClassName(className, state),
      )}
    />
  );
});

/* ─── PaginationButton ─────────────────────────────────────────────────────── */

/**
 * A numbered page button.
 * Renders a `<button>` element (a Base UI `Button`, so `render`, `disabled` and
 * `focusableWhenDisabled` work as usual). `active` marks the current page with
 * `aria-current="page"` and `data-active`.
 */
export const PaginationButton = React.forwardRef<HTMLButtonElement, PaginationButtonProps>(
  function PaginationButton({ active = false, ...props }, forwardedRef) {
    return (
      <PaginationControl
        {...props}
        ref={forwardedRef}
        active={active}
        baseClassName={cn(
          'inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-1 text-sm font-medium transition-colors',
          active
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-muted-foreground hover:bg-accent hover:text-foreground',
        )}
      />
    );
  },
);
PaginationButton.displayName = 'PaginationButton';

/* ─── PaginationPrevious ───────────────────────────────────────────────────── */

const navButtonClasses =
  'inline-flex h-8 items-center justify-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground';

/**
 * A "Previous page" navigation button.
 * Renders a `<button>` element. The chevron is mirrored in right-to-left contexts.
 * Pass `children` to replace the visible text and `aria-label` to localize the accessible name.
 */
export const PaginationPrevious = React.forwardRef<HTMLButtonElement, PaginationPreviousProps>(
  function PaginationPrevious({ children, ...props }, forwardedRef) {
    return (
      <PaginationControl
        aria-label="Go to previous page"
        {...props}
        ref={forwardedRef}
        baseClassName={navButtonClasses}
      >
        <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        {children ?? <span>Previous</span>}
      </PaginationControl>
    );
  },
);
PaginationPrevious.displayName = 'PaginationPrevious';

/* ─── PaginationNext ───────────────────────────────────────────────────────── */

/**
 * A "Next page" navigation button.
 * Renders a `<button>` element. The chevron is mirrored in right-to-left contexts.
 * Pass `children` to replace the visible text and `aria-label` to localize the accessible name.
 */
export const PaginationNext = React.forwardRef<HTMLButtonElement, PaginationNextProps>(
  function PaginationNext({ children, ...props }, forwardedRef) {
    return (
      <PaginationControl
        aria-label="Go to next page"
        {...props}
        ref={forwardedRef}
        baseClassName={navButtonClasses}
      >
        {children ?? <span>Next</span>}
        <ChevronRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
      </PaginationControl>
    );
  },
);
PaginationNext.displayName = 'PaginationNext';

/* ─── PaginationEllipsis ───────────────────────────────────────────────────── */

/**
 * An ellipsis indicator for skipped page ranges.
 * Renders a `<span>` element; the icon is hidden and `label` is announced instead.
 */
export const PaginationEllipsis = React.forwardRef<HTMLSpanElement, PaginationEllipsisProps>(
  function PaginationEllipsis(
    { render, className, style, label = 'More pages', ...elementProps },
    forwardedRef,
  ) {
    return useStyledElement('span', { render, className, style }, {
      baseClassName: 'flex h-8 w-8 items-center justify-center text-muted-foreground',
      state: EMPTY_STATE,
      ref: forwardedRef,
      props: {
        children: (
          <>
            <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">{label}</span>
          </>
        ),
        ...elementProps,
      },
    });
  },
);
PaginationEllipsis.displayName = 'PaginationEllipsis';

/* ─── Namespaces ───────────────────────────────────────────────────────────── */

export namespace Pagination {
  export type Props = PaginationProps;
}
export namespace PaginationContent {
  export type Props = PaginationContentProps;
}
export namespace PaginationItem {
  export type Props = PaginationItemProps;
}
export namespace PaginationButton {
  export type Props = PaginationButtonProps;
  export type State = PaginationButtonState;
}
export namespace PaginationPrevious {
  export type Props = PaginationPreviousProps;
}
export namespace PaginationNext {
  export type Props = PaginationNextProps;
}
export namespace PaginationEllipsis {
  export type Props = PaginationEllipsisProps;
}
