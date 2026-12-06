<script setup lang="ts">
import { computed, useId } from 'vue';
import type { TabItem } from './types';

const props = defineProps<{
  items: TabItem[];
  /** Accessible name for the tab list. */
  label?: string;
}>();
const active = defineModel<string>({ required: true });
const uid = useId();

const enabled = computed(() => props.items.filter((i) => !i.disabled));

function select(value: string, focus = false) {
  active.value = value;
  if (focus) document.getElementById(`${uid}-tab-${value}`)?.focus();
}

// WAI-ARIA tabs pattern with automatic activation.
function onKeydown(event: KeyboardEvent) {
  const list = enabled.value;
  const index = list.findIndex((i) => i.value === active.value);
  const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
  const next = rtl ? 'ArrowLeft' : 'ArrowRight';
  const prev = rtl ? 'ArrowRight' : 'ArrowLeft';
  let target: TabItem | undefined;
  if (event.key === next) target = list[(index + 1) % list.length];
  else if (event.key === prev) target = list[(index - 1 + list.length) % list.length];
  else if (event.key === 'Home') target = list[0];
  else if (event.key === 'End') target = list[list.length - 1];
  if (!target) return;
  event.preventDefault();
  select(target.value, true);
}
</script>

<template>
  <div class="gnome-tabs">
    <div class="gnome-tabs-list" role="tablist" :aria-label="label" @keydown="onKeydown">
      <button
        v-for="item in items"
        :id="`${uid}-tab-${item.value}`"
        :key="item.value"
        type="button"
        role="tab"
        class="gnome-tab"
        :aria-selected="item.value === active"
        :aria-controls="`${uid}-panel-${item.value}`"
        :tabindex="item.value === active ? 0 : -1"
        :disabled="item.disabled"
        :data-selected="item.value === active ? '' : undefined"
        @click="select(item.value)"
      >
        {{ item.label }}
      </button>
    </div>
    <template v-for="item in items" :key="item.value">
      <div
        v-if="item.value === active"
        :id="`${uid}-panel-${item.value}`"
        role="tabpanel"
        class="gnome-tab-panel"
        tabindex="0"
        :aria-labelledby="`${uid}-tab-${item.value}`"
      >
        <!-- one named slot per tab value -->
        <slot :name="item.value" />
      </div>
    </template>
  </div>
</template>
