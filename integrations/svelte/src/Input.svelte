<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLInputAttributes, 'class' | 'value'> {
    value?: string;
    invalid?: boolean;
  }

  // id, name, placeholder, disabled, aria-describedby ... are forwarded to the <input>.
  let { value = $bindable(''), invalid = false, type = 'text', ...rest }: Props = $props();
</script>

<input
  {...rest}
  {type}
  bind:value
  class="gnome-input"
  aria-invalid={invalid ? 'true' : undefined}
  data-invalid={invalid ? '' : undefined}
/>
