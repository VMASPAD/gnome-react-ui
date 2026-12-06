<script setup lang="ts">
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<{ disabled?: boolean }>(), { disabled: false });
const checked = defineModel<boolean>({ default: false });

function toggle() {
  if (!props.disabled) checked.value = !checked.value;
}
</script>

<template>
  <!--
    A <button role="switch"> is labelable: pair it with <label for="id"> or aria-label.
    Space/Enter activate it natively because it is a real <button>.
  -->
  <button
    v-bind="$attrs"
    type="button"
    role="switch"
    class="gnome-switch"
    :aria-checked="checked"
    :disabled="disabled"
    :data-checked="checked ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    @click="toggle"
  >
    <span class="gnome-switch-thumb" aria-hidden="true" />
  </button>
</template>
