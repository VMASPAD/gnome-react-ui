<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLButtonAttributes, 'class' | 'type' | 'role'> {
    checked?: boolean;
  }

  // A <button role="switch"> is labelable: pair it with <label for="id"> or aria-label.
  let { checked = $bindable(false), disabled = false, onclick, ...rest }: Props = $props();
</script>

<button
  {...rest}
  type="button"
  role="switch"
  class="gnome-switch"
  aria-checked={checked}
  {disabled}
  data-checked={checked ? '' : undefined}
  data-disabled={disabled ? '' : undefined}
  onclick={(event) => {
    checked = !checked;
    onclick?.(event);
  }}
>
  <span class="gnome-switch-thumb" aria-hidden="true"></span>
</button>
