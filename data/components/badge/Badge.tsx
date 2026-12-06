'use client';
import * as React from 'react';
import type { BaseUIComponentProps } from '../utils/types';
import { useStyledElement } from '../utils/useStyledElement';

/* ─── Types ────────────────────────────────────────────────────────────────── */

export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'outline';

export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeState {
  /** The current visual variant. Reflected as `data-variant`. */
  variant: BadgeVariant;
  /** The current size. Reflected as `data-size`. */
  size: BadgeSize;
}

export interface BadgeProps extends BaseUIComponentProps<'span', BadgeState> {
  /**
   * The visual style variant of the badge.
   * @default 'default'
   * @example
   * ```tsx
   * <Badge variant="success">Online</Badge>
   * ```
   */
  variant?: BadgeVariant | undefined;
  /**
   * The size of the badge.
   * @default 'md'
   */
  size?: BadgeSize | undefined;
}

/* ─── Styles (CSS variables from globals.css) ──────────────────────────────── */

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-muted text-muted-foreground border-border',
  primary: 'bg-primary/10 text-primary border-primary/25',
  secondary: 'bg-secondary text-secondary-foreground border-border',
  success: 'bg-success/10 text-success-foreground border-success/20 dark:text-success',
  warning: 'bg-warning/10 text-warning-foreground border-warning/20 dark:text-warning',
  destructive: 'bg-destructive/10 text-destructive border-destructive/25',
  outline: 'bg-transparent text-foreground border-border',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-0.5 text-xs',
  lg: 'px-3 py-1 text-sm',
};

/* ─── Badge ────────────────────────────────────────────────────────────────── */

/**
 * A small label component for status, categories, or counts.
 * Renders a `<span>` element.
 *
 * Badges are not interactive. To make one a link, use the `render` prop:
 * `<Badge render={<a href="/new" />}>New</Badge>`.
 *
 * @example
 * ```tsx
 * <Badge variant="primary" size="sm">Beta</Badge>
 * ```
 */
export const Badge = React.forwardRef<HTMLSpanElement, Badge.Props>(function Badge(
  componentProps,
  forwardedRef,
) {
  const { render, className, style, variant = 'default', size = 'md', ...elementProps } =
    componentProps;

  const state: Badge.State = { variant, size };

  return useStyledElement('span', { render, className, style }, {
    baseClassName: [
      'inline-flex items-center gap-1 rounded-full border font-medium transition-colors',
      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
      variantStyles[variant],
      sizeStyles[size],
    ].join(' '),
    state,
    ref: forwardedRef,
    props: elementProps,
  });
});
Badge.displayName = 'Badge';

export namespace Badge {
  export type Props = BadgeProps;
  export type State = BadgeState;
  export type Variant = BadgeVariant;
  export type Size = BadgeSize;
}
