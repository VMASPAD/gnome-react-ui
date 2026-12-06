'use client';
import * as React from 'react';
import type { BaseUIComponentProps } from '../utils/types';
import { useStyledElement } from '../utils/useStyledElement';

/* ─── Types ────────────────────────────────────────────────────────────────── */

export type CardVariant = 'default' | 'ghost' | 'outlined' | 'filled';

export interface CardState {
  /** The current visual variant. Reflected as `data-variant`. */
  variant: CardVariant;
}

export interface CardProps extends BaseUIComponentProps<'div', CardState> {
  /**
   * The visual style variant of the card.
   * @default 'default'
   * @example
   * ```tsx
   * <Card variant="outlined">…</Card>
   * ```
   */
  variant?: CardVariant | undefined;
}

/** Parts without their own visual variants have an empty state. */
export interface CardPartState {}

export interface CardHeaderProps extends BaseUIComponentProps<'div', CardPartState> {}
export interface CardTitleProps extends BaseUIComponentProps<'h3', CardPartState> {}
export interface CardDescriptionProps extends BaseUIComponentProps<'p', CardPartState> {}
export interface CardContentProps extends BaseUIComponentProps<'div', CardPartState> {}
export interface CardFooterProps extends BaseUIComponentProps<'div', CardPartState> {}

/* ─── Styles (CSS variables from globals.css) ──────────────────────────────── */

const variantStyles: Record<CardVariant, string> = {
  default: 'border border-border bg-card text-card-foreground shadow-sm hover:shadow-md',
  ghost: 'border border-transparent bg-transparent text-card-foreground hover:bg-accent/40',
  outlined: 'border-2 border-border bg-transparent text-card-foreground hover:border-primary/50',
  filled: 'border border-primary/20 bg-primary/8 text-card-foreground hover:bg-primary/12',
};

const EMPTY_PART_STATE: CardPartState = {};

/* ─── Card ─────────────────────────────────────────────────────────────────── */

/**
 * A surface for grouping related content.
 * Renders a `<div>` element.
 *
 * Compose it with `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` and `CardFooter`.
 * To make the whole card a link use `render`: `<Card render={<a href="/docs" />}>`.
 *
 * @example
 * ```tsx
 * <Card variant="outlined">
 *   <CardHeader>
 *     <CardTitle>Files</CardTitle>
 *     <CardDescription>Browse your documents.</CardDescription>
 *   </CardHeader>
 *   <CardContent>…</CardContent>
 *   <CardFooter>…</CardFooter>
 * </Card>
 * ```
 */
export const Card = React.forwardRef<HTMLDivElement, Card.Props>(function Card(
  componentProps,
  forwardedRef,
) {
  const { render, className, style, variant = 'default', ...elementProps } = componentProps;
  const state: Card.State = { variant };

  return useStyledElement('div', { render, className, style }, {
    baseClassName: [
      'rounded-2xl transition-all duration-200',
      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
      variantStyles[variant],
    ].join(' '),
    state,
    ref: forwardedRef,
    props: elementProps,
  });
});
Card.displayName = 'Card';

/* ─── CardHeader ───────────────────────────────────────────────────────────── */

/** Top section of a card. Renders a `<div>` element. */
export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { render, className, style, ...elementProps },
  forwardedRef,
) {
  return useStyledElement('div', { render, className, style }, {
    baseClassName: 'flex flex-col space-y-1.5 p-6',
    state: EMPTY_PART_STATE,
    ref: forwardedRef,
    props: elementProps,
  });
});
CardHeader.displayName = 'CardHeader';

/* ─── CardTitle ────────────────────────────────────────────────────────────── */

/**
 * Title of a card. Renders an `<h3>` element.
 * Use `render={<h2 />}` (or any other level) to fit the heading outline of your page.
 */
export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle(
  { render, className, style, ...elementProps },
  forwardedRef,
) {
  return useStyledElement('h3', { render, className, style }, {
    baseClassName: 'text-xl font-semibold leading-none tracking-tight text-card-foreground',
    state: EMPTY_PART_STATE,
    ref: forwardedRef,
    props: elementProps,
  });
});
CardTitle.displayName = 'CardTitle';

/* ─── CardDescription ──────────────────────────────────────────────────────── */

/** Supporting text under the title. Renders a `<p>` element. */
export const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  function CardDescription({ render, className, style, ...elementProps }, forwardedRef) {
    return useStyledElement('p', { render, className, style }, {
      baseClassName: 'text-sm text-muted-foreground',
      state: EMPTY_PART_STATE,
      ref: forwardedRef,
      props: elementProps,
    });
  },
);
CardDescription.displayName = 'CardDescription';

/* ─── CardContent ──────────────────────────────────────────────────────────── */

/** Main body of a card. Renders a `<div>` element. */
export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(function CardContent(
  { render, className, style, ...elementProps },
  forwardedRef,
) {
  return useStyledElement('div', { render, className, style }, {
    baseClassName: 'p-6 pt-0',
    state: EMPTY_PART_STATE,
    ref: forwardedRef,
    props: elementProps,
  });
});
CardContent.displayName = 'CardContent';

/* ─── CardFooter ───────────────────────────────────────────────────────────── */

/** Bottom section of a card, typically actions. Renders a `<div>` element. */
export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { render, className, style, ...elementProps },
  forwardedRef,
) {
  return useStyledElement('div', { render, className, style }, {
    baseClassName: 'flex items-center p-6 pt-0',
    state: EMPTY_PART_STATE,
    ref: forwardedRef,
    props: elementProps,
  });
});
CardFooter.displayName = 'CardFooter';

/* ─── Namespaces ───────────────────────────────────────────────────────────── */

export namespace Card {
  export type Props = CardProps;
  export type State = CardState;
  export type Variant = CardVariant;
}
export namespace CardHeader {
  export type Props = CardHeaderProps;
}
export namespace CardTitle {
  export type Props = CardTitleProps;
}
export namespace CardDescription {
  export type Props = CardDescriptionProps;
}
export namespace CardContent {
  export type Props = CardContentProps;
}
export namespace CardFooter {
  export type Props = CardFooterProps;
}
