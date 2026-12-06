'use client';
import * as React from 'react';
import type { BaseUIComponentProps } from '../utils/types';
import { useStyledElement } from '../utils/useStyledElement';

export interface LabelState {}

const EMPTY_STATE: LabelState = {};

export interface LabelProps extends BaseUIComponentProps<'label', LabelState> {}

/**
 * A label component that renders a styled `<label>` element.
 * Designed to pair with form controls (Input, Textarea, Select, etc.).
 *
 * Associate it with a control through `htmlFor`/`id`, or wrap the control inside the label.
 * Inside a `Field.Root`, prefer `Field.Label`, which wires the association automatically.
 * `peer-disabled:*` styles only apply when the control follows the label in the DOM and has the
 * `peer` class.
 *
 * @example
 * ```tsx
 * <Label htmlFor="email">Email address</Label>
 * <Input id="email" placeholder="you@example.com" />
 * ```
 */
export const Label = React.forwardRef<HTMLLabelElement, Label.Props>(function Label(
  { render, className, style, ...elementProps },
  forwardedRef,
) {
  return useStyledElement('label', { render, className, style }, {
    baseClassName: [
      'text-sm font-medium text-foreground leading-none',
      'peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
    ].join(' '),
    state: EMPTY_STATE,
    ref: forwardedRef,
    props: elementProps,
  });
});
Label.displayName = 'Label';

export namespace Label {
  export type Props = LabelProps;
  export type State = LabelState;
}
