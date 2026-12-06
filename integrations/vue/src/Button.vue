<script setup lang="ts">
import type { ButtonVariant, ButtonSize } from './types';

withDefaults(
  defineProps<{
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Square button for icon-only content (remember to set `aria-label`). */
    iconOnly?: boolean;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
  }>(),
  { variant: 'primary', size: 'md', iconOnly: false, type: 'button', disabled: false },
);
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :data-disabled="disabled ? '' : undefined"
    :class="[
      'gnome-button',
      variant !== 'primary' && `gnome-button--${variant}`,
      size !== 'md' && `gnome-button--${size}`,
      iconOnly && 'gnome-button--icon',
    ]"
  >
    <slot />
  </button>
</template>
