'use client';
import * as React from 'react';
import type { BaseUIComponentProps } from '../utils/types';
import { Field } from '../field';
import { cn } from '../../lib/cn';
import { resolveClassName } from '../utils/resolveClassName';

export interface TextareaState extends Field.Control.State {}

export interface TextareaProps
  extends Omit<BaseUIComponentProps<'textarea', TextareaState>, 'value' | 'defaultValue'> {
  /**
   * The value of the textarea. Use when controlled.
   */
  value?: React.ComponentProps<'textarea'>['value'] | undefined;
  /**
   * The default value of the textarea. Use when uncontrolled.
   */
  defaultValue?: React.ComponentProps<'textarea'>['defaultValue'] | undefined;
  /**
   * Callback fired when the `value` changes. Use when controlled.
   */
  onValueChange?: Field.Control.Props['onValueChange'] | undefined;
}

/**
 * A textarea component for multi-line text input.
 * Renders a `<textarea>` element with consistent GNOME-style theming.
 *
 * It is a `Field.Control` rendered as a `<textarea>`, so inside `Field.Root` it picks up
 * labelling, disabled state and validation, and exposes the Field state as `data-*`
 * attributes (`data-invalid`, `data-dirty`, `data-focused`, ...).
 *
 * @example
 * ```tsx
 * <Textarea placeholder="Write your message..." rows={4} />
 * ```
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, Textarea.Props>(function Textarea(
  componentProps,
  forwardedRef,
) {
  const { className, render, ...elementProps } = componentProps;

  return (
    <Field.Control
      // SAFETY: `Field.Control` is typed for `<input>`; the textarea shares every prop it uses
      // (value, defaultValue, onChange, disabled, name, id, ...). The `render` prop swaps the tag.
      {...(elementProps as Field.Control.Props)}
      ref={forwardedRef as React.Ref<HTMLInputElement>}
      render={render ?? <textarea />}
      className={(state: Field.Control.State) =>
        cn(
          'flex min-h-[80px] w-full rounded-xl border border-input bg-card px-3 py-2 text-sm text-foreground shadow-sm transition-colors',
          'placeholder:text-muted-foreground',
          'focus-visible:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
          'aria-invalid:border-destructive data-[invalid]:border-destructive',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'resize-y',
          resolveClassName(className, state),
        )
      }
    />
  );
});
Textarea.displayName = 'Textarea';

export namespace Textarea {
  export type Props = TextareaProps;
  export type State = TextareaState;
}
