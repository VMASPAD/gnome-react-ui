<script setup lang="ts">
import type { CardVariant } from './types';

withDefaults(defineProps<{ variant?: CardVariant }>(), { variant: 'default' });
</script>

<template>
  <div :class="['gnome-card', variant !== 'default' && `gnome-card--${variant}`]">
    <slot />
  </div>
</template>
