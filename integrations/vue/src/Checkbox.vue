<script setup lang="ts">
import { ref, watchEffect } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<{ indeterminate?: boolean; disabled?: boolean }>(), {
  indeterminate: false,
  disabled: false,
});
const checked = defineModel<boolean>({ default: false });
const el = ref<HTMLInputElement | null>(null);

// `indeterminate` is a DOM property, not an HTML attribute.
watchEffect(() => {
  if (el.value) el.value.indeterminate = props.indeterminate;
});
</script>

<template>
  <input
    v-bind="$attrs"
    ref="el"
    v-model="checked"
    type="checkbox"
    class="gnome-checkbox"
    :disabled="disabled"
    :data-checked="checked && !indeterminate ? '' : undefined"
    :data-indeterminate="indeterminate ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
  />
</template>
