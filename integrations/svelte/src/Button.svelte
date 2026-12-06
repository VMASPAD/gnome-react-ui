<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import type { ButtonVariant, ButtonSize } from './types';

  interface Props extends Omit<HTMLButtonAttributes, 'class'> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Square button for icon-only content (remember to set `aria-label`). */
    iconOnly?: boolean;
    class?: string;
    children?: Snippet;
  }

  let {
    variant = 'primary',
    size = 'md',
    iconOnly = false,
    type = 'button',
    disabled = false,
    class: extra = '',
    children,
    ...rest
  }: Props = $props();

  const classes = $derived(
    [
      'gnome-button',
      variant !== 'primary' && `gnome-button--${variant}`,
      size !== 'md' && `gnome-button--${size}`,
      iconOnly && 'gnome-button--icon',
      extra,
    ]
      .filter(Boolean)
      .join(' '),
  );
</script>

<button {...rest} {type} {disabled} data-disabled={disabled ? '' : undefined} class={classes}>
  {@render children?.()}
</button>
