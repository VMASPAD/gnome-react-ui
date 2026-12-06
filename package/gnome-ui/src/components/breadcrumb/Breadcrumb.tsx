'use client';
import * as React from 'react';
import type { BaseUIComponentProps } from '../utils/types';
import { useStyledElement } from '../utils/useStyledElement';

/* ─── Types ────────────────────────────────────────────────────────────────── */

/** Parts without visual variants have an empty state. */
export interface BreadcrumbPartState {}

export interface BreadcrumbLinkState {
  /** Whether the link represents the current page. Reflected as `data-current`. */
  current: boolean;
}

export interface BreadcrumbProps extends BaseUIComponentProps<'nav', BreadcrumbPartState> {}
export interface BreadcrumbListProps extends BaseUIComponentProps<'ol', BreadcrumbPartState> {}
export interface BreadcrumbItemProps extends BaseUIComponentProps<'li', BreadcrumbPartState> {}
export interface BreadcrumbLinkProps extends BaseUIComponentProps<'a', BreadcrumbLinkState> {
  /**
   * Whether this link represents the current page. Sets `aria-current="page"`.
   * @default false
   */
  active?: boolean | undefined;
}
export interface BreadcrumbSeparatorProps
  extends BaseUIComponentProps<'li', BreadcrumbPartState> {}
export interface BreadcrumbEllipsisProps
  extends BaseUIComponentProps<'span', BreadcrumbPartState> {
  /**
   * Accessible text announced for the collapsed items.
   * @default 'More'
   */
  label?: string | undefined;
}

const EMPTY_STATE: BreadcrumbPartState = {};

/* ─── Breadcrumb ───────────────────────────────────────────────────────────── */

/**
 * Navigational breadcrumb trail.
 * Renders a `<nav>` landmark with `aria-label="Breadcrumb"` (override it with `aria-label`
 * when the page has several breadcrumb trails or is localized).
 *
 * @example
 * ```tsx
 * <Breadcrumb>
 *   <BreadcrumbList>
 *     <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
 *     <BreadcrumbSeparator />
 *     <BreadcrumbItem><BreadcrumbLink active>Settings</BreadcrumbLink></BreadcrumbItem>
 *   </BreadcrumbList>
 * </Breadcrumb>
 * ```
 */
export const Breadcrumb = React.forwardRef<HTMLElement, Breadcrumb.Props>(function Breadcrumb(
  { render, className, style, ...elementProps },
  forwardedRef,
) {
  return useStyledElement('nav', { render, className, style }, {
    baseClassName: '',
    state: EMPTY_STATE,
    ref: forwardedRef,
    props: { 'aria-label': 'Breadcrumb', ...elementProps },
  });
});
Breadcrumb.displayName = 'Breadcrumb';

/* ─── BreadcrumbList ───────────────────────────────────────────────────────── */

/**
 * Ordered list of breadcrumb items.
 * Renders an `<ol>` element.
 */
export const BreadcrumbList = React.forwardRef<HTMLOListElement, BreadcrumbListProps>(
  function BreadcrumbList({ render, className, style, ...elementProps }, forwardedRef) {
    return useStyledElement('ol', { render, className, style }, {
      baseClassName: 'flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground',
      state: EMPTY_STATE,
      ref: forwardedRef,
      props: elementProps,
    });
  },
);
BreadcrumbList.displayName = 'BreadcrumbList';

/* ─── BreadcrumbItem ───────────────────────────────────────────────────────── */

/**
 * A single breadcrumb step.
 * Renders an `<li>` element.
 */
export const BreadcrumbItem = React.forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  function BreadcrumbItem({ render, className, style, ...elementProps }, forwardedRef) {
    return useStyledElement('li', { render, className, style }, {
      baseClassName: 'inline-flex items-center gap-1.5',
      state: EMPTY_STATE,
      ref: forwardedRef,
      props: elementProps,
    });
  },
);
BreadcrumbItem.displayName = 'BreadcrumbItem';

/* ─── BreadcrumbLink ───────────────────────────────────────────────────────── */

/**
 * An anchor within a breadcrumb item.
 * Pass `active` to mark the current page (`aria-current="page"`, `data-current`).
 * Renders an `<a>` element. Use `render` to plug in a router link:
 * `<BreadcrumbLink render={<NextLink href="/docs" />}>Docs</BreadcrumbLink>`.
 */
export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  function BreadcrumbLink(
    { render, className, style, active = false, ...elementProps },
    forwardedRef,
  ) {
    const state: BreadcrumbLinkState = { current: active };

    return useStyledElement('a', { render, className, style }, {
      baseClassName: [
        'rounded-sm transition-colors duration-150',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        active
          ? 'font-medium text-foreground pointer-events-none'
          : 'text-muted-foreground hover:text-foreground',
      ].join(' '),
      state,
      ref: forwardedRef,
      props: { 'aria-current': active ? 'page' : undefined, ...elementProps },
    });
  },
);
BreadcrumbLink.displayName = 'BreadcrumbLink';

/* ─── BreadcrumbSeparator ──────────────────────────────────────────────────── */

/**
 * A visual separator between breadcrumb items.
 * Renders an `<li>` element with `role="presentation"`, hidden from assistive technology.
 * The default chevron is mirrored in right-to-left contexts.
 */
export const BreadcrumbSeparator = React.forwardRef<HTMLLIElement, BreadcrumbSeparatorProps>(
  function BreadcrumbSeparator(
    { render, className, style, children, ...elementProps },
    forwardedRef,
  ) {
    return useStyledElement('li', { render, className, style }, {
      baseClassName: 'text-muted-foreground/50',
      state: EMPTY_STATE,
      ref: forwardedRef,
      props: {
        role: 'presentation',
        'aria-hidden': true,
        children: children ?? (
          <svg
            className="h-3.5 w-3.5 rtl:-scale-x-100"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        ),
        ...elementProps,
      },
    });
  },
);
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator';

/* ─── BreadcrumbEllipsis ───────────────────────────────────────────────────── */

/**
 * An ellipsis indicator for collapsed breadcrumb items.
 * Renders a `<span>` element; the glyph is hidden from assistive technology and a visually
 * hidden `label` is announced instead. Use `render={<button />}` to make it an interactive
 * trigger (for example for a menu with the hidden items).
 */
export const BreadcrumbEllipsis = React.forwardRef<HTMLSpanElement, BreadcrumbEllipsisProps>(
  function BreadcrumbEllipsis(
    { render, className, style, label = 'More', ...elementProps },
    forwardedRef,
  ) {
    return useStyledElement('span', { render, className, style }, {
      baseClassName:
        'flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring',
      state: EMPTY_STATE,
      ref: forwardedRef,
      props: {
        children: (
          <>
            <span aria-hidden="true">⋯</span>
            <span className="sr-only">{label}</span>
          </>
        ),
        ...elementProps,
      },
    });
  },
);
BreadcrumbEllipsis.displayName = 'BreadcrumbEllipsis';

/* ─── Namespaces ───────────────────────────────────────────────────────────── */

export namespace Breadcrumb {
  export type Props = BreadcrumbProps;
}
export namespace BreadcrumbList {
  export type Props = BreadcrumbListProps;
}
export namespace BreadcrumbItem {
  export type Props = BreadcrumbItemProps;
}
export namespace BreadcrumbLink {
  export type Props = BreadcrumbLinkProps;
  export type State = BreadcrumbLinkState;
}
export namespace BreadcrumbSeparator {
  export type Props = BreadcrumbSeparatorProps;
}
export namespace BreadcrumbEllipsis {
  export type Props = BreadcrumbEllipsisProps;
}
