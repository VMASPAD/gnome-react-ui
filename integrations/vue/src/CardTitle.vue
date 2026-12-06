<script setup lang="ts">
withDefaults(defineProps<{ as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' }>(), { as: 'h3' });
</script>

<template>
  <component :is="as" class="gnome-card-title"><slot /></component>
</template>
