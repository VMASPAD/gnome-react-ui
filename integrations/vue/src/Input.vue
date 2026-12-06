<script setup lang="ts">
defineOptions({ inheritAttrs: false });

withDefaults(defineProps<{ invalid?: boolean; type?: string }>(), { invalid: false, type: 'text' });
const model = defineModel<string>({ default: '' });
</script>

<template>
  <!-- id, name, placeholder, disabled, aria-describedby ... fall through to the <input> -->
  <input
    v-bind="$attrs"
    v-model="model"
    :type="type"
    class="gnome-input"
    :aria-invalid="invalid ? 'true' : undefined"
    :data-invalid="invalid ? '' : undefined"
  />
</template>
