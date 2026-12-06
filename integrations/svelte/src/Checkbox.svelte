<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLInputAttributes, 'class' | 'type' | 'checked' | 'indeterminate'> {
    checked?: boolean;
    indeterminate?: boolean;
  }

  let { checked = $bindable(false), indeterminate = false, disabled = false, ...rest }: Props = $props();
</script>

<input
  {...rest}
  type="checkbox"
  class="gnome-checkbox"
  bind:checked
  {indeterminate}
  {disabled}
  data-checked={checked && !indeterminate ? '' : undefined}
  data-indeterminate={indeterminate ? '' : undefined}
  data-disabled={disabled ? '' : undefined}
/>
