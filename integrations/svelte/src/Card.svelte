<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { CardVariant } from './types';

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
    variant?: CardVariant;
    children?: Snippet;
  }

  let { variant = 'default', children, ...rest }: Props = $props();
</script>

<div {...rest} class={variant === 'default' ? 'gnome-card' : `gnome-card gnome-card--${variant}`}>
  {@render children?.()}
</div>
