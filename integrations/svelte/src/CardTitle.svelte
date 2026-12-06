<script lang="ts">
  import type { Snippet } from 'svelte';

  let { as = 'h3', children }: { as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div'; children?: Snippet } = $props();
</script>

<svelte:element this={as} class="gnome-card-title">{@render children?.()}</svelte:element>
