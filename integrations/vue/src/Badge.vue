<script setup lang="ts">
import type { BadgeVariant, BadgeSize } from './types';

withDefaults(defineProps<{ variant?: BadgeVariant; size?: BadgeSize }>(), {
  variant: 'default',
  size: 'md',
});
</script>

<template>
  <span
    :class="[
      'gnome-badge',
      variant !== 'default' && `gnome-badge--${variant}`,
      size !== 'md' && `gnome-badge--${size}`,
    ]"
  >
    <slot />
  </span>
</template>
