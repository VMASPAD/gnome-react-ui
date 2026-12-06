<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { BadgeVariant, BadgeSize } from './types';

  let {
    variant = 'default',
    size = 'md',
    children,
  }: { variant?: BadgeVariant; size?: BadgeSize; children?: Snippet } = $props();

  const classes = $derived(
    ['gnome-badge', variant !== 'default' && `gnome-badge--${variant}`, size !== 'md' && `gnome-badge--${size}`]
      .filter(Boolean)
      .join(' '),
  );
</script>

<span class={classes}>{@render children?.()}</span>
