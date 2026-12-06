<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { TabItem } from './types';

  interface Props {
    items: TabItem[];
    value: string;
    /** Accessible name for the tab list. */
    label?: string;
    /** Renders the panel content for the active tab value. */
    panel: Snippet<[string]>;
  }

  let { items, value = $bindable(), label, panel }: Props = $props();

  const uid = $props.id();
  const enabled = $derived(items.filter((i) => !i.disabled));

  function select(next: string, focus = false) {
    value = next;
    if (focus) document.getElementById(`${uid}-tab-${next}`)?.focus();
  }

  // WAI-ARIA tabs pattern with automatic activation.
  function onkeydown(event: KeyboardEvent) {
    const index = enabled.findIndex((i) => i.value === value);
    const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
    const next = rtl ? 'ArrowLeft' : 'ArrowRight';
    const prev = rtl ? 'ArrowRight' : 'ArrowLeft';
    let target: TabItem | undefined;
    if (event.key === next) target = enabled[(index + 1) % enabled.length];
    else if (event.key === prev) target = enabled[(index - 1 + enabled.length) % enabled.length];
    else if (event.key === 'Home') target = enabled[0];
    else if (event.key === 'End') target = enabled[enabled.length - 1];
    if (!target) return;
    event.preventDefault();
    select(target.value, true);
  }
</script>

<div class="gnome-tabs">
  <!-- svelte-ignore a11y_interactive_supports_focus -->
  <div class="gnome-tabs-list" role="tablist" aria-label={label} {onkeydown}>
    {#each items as item (item.value)}
      <button
        id="{uid}-tab-{item.value}"
        type="button"
        role="tab"
        class="gnome-tab"
        aria-selected={item.value === value}
        aria-controls="{uid}-panel-{item.value}"
        tabindex={item.value === value ? 0 : -1}
        disabled={item.disabled}
        data-selected={item.value === value ? '' : undefined}
        onclick={() => select(item.value)}
      >
        {item.label}
      </button>
    {/each}
  </div>
  {#each items as item (item.value)}
    {#if item.value === value}
      <div
        id="{uid}-panel-{item.value}"
        role="tabpanel"
        class="gnome-tab-panel"
        tabindex="0"
        aria-labelledby="{uid}-tab-{item.value}"
      >
        {@render panel(item.value)}
      </div>
    {/if}
  {/each}
</div>
