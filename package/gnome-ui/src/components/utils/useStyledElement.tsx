'use client';
import * as React from 'react';
import { cn } from '../../lib/cn';
import { useRenderElement } from './useRenderElement';
import { resolveClassName } from './resolveClassName';

type IntrinsicTagName = keyof React.JSX.IntrinsicElements;

export type StyledElementOptions<State> = {
  /** Tailwind classes that always apply. User `className` is merged after them with `tailwind-merge`. */
  baseClassName: string;
  /** Component state. Every truthy entry is reflected as a `data-*` attribute. */
  state: State;
  /** Forwarded ref (`any` element type: the helper is shared by components rendering different tags). */
  ref?: React.Ref<any> | undefined;
  /** Extra props computed by the component (`aria-*`, ids, ...). They are merged before user props. */
  props?: React.HTMLAttributes<HTMLElement> | undefined;
};

/**
 * Internal helper shared by the themed components (Badge, Card, Breadcrumb, ...).
 * It wraps `useRenderElement` so these components get, like Base UI parts:
 * `render` prop support, function `className`/`style`, state `data-*` attributes and merged refs,
 * while user classes still win over the built-in Tailwind classes (`tailwind-merge`).
 */
export function useStyledElement<
  State extends Record<string, any>,
  TagName extends IntrinsicTagName,
>(
  tag: TagName,
  componentProps: useRenderElement.ComponentProps<State>,
  options: StyledElementOptions<State>,
): React.ReactElement {
  const { className, style, render } = componentProps;
  const { baseClassName, state, ref, props } = options;

  // `as 'div'`: the props type of `useRenderElement` is derived from the tag name and cannot be
  // resolved for a generic tag. All themed components only pass plain HTML attributes.
  return useRenderElement<State, HTMLElement, 'div'>(
    tag as 'div',
    { render, style, className: cn(baseClassName, resolveClassName(className, state)) },
    { state, ref, props },
  );
}
