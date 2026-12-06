<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children }: { children?: Snippet } = $props();
</script>

<p class="gnome-card-description">{@render children?.()}</p>
