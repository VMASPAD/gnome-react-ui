# gnome-ui reference components for Svelte 5

> **Reference implementation (CSS + components, not Base UI behavior).** Base UI is React-only, so there is no
> Svelte port of `gnome-ui`. These components reproduce the look of gnome-ui with
> [`public/gnome-ui.css`](../../public/gnome-ui.css) and implement the accessibility patterns by hand.
> They are small enough to copy into your project. They are not published to npm.

Targets **Svelte 5** (runes: `$props`, `$bindable`, `$derived`, snippets). They do not compile on Svelte 4.

## Included

`GnomeButton`, `GnomeBadge`, `GnomeCard` (+ `Header`, `Title`, `Description`, `Content`, `Footer`), `GnomeInput`,
`GnomeSwitch`, `GnomeCheckbox`, `GnomeTabs`. Alert, avatar, progress, tooltip, breadcrumb, pagination and separator
are plain markup with `gnome-*` classes.

## Use

Copy `src/` into your app (for example `src/lib/gnome/`) and load `gnome-ui.css` once (in `+layout.svelte`, `app.html` or your entry file). Put `class="gnome-root"` on your root element.

```svelte
<script lang="ts">
  import { GnomeButton, GnomeSwitch, GnomeTabs } from '$lib/gnome';

  let notifications = $state(true);
  let tab = $state('overview');
  const items = [
    { value: 'overview', label: 'Overview' },
    { value: 'activity', label: 'Activity' },
  ];
</script>

<GnomeSwitch id="notify" bind:checked={notifications} />
<label class="gnome-label" for="notify">Notifications</label>

<GnomeTabs bind:value={tab} {items} label="Sections">
  {#snippet panel(current)}
    {current === 'overview' ? 'Overview content' : 'Activity content'}
  {/snippet}
</GnomeTabs>

<GnomeButton variant="outline" size="sm" onclick={save}>Save</GnomeButton>
```

A full example is in [`example/App.svelte`](./example/App.svelte).

## Accessibility notes

- Switch is `<button role="switch" aria-checked>`; checkbox is a native `<input type="checkbox">`.
- Tabs: `tablist`/`tab`/`tabpanel`, roving `tabindex`, Arrow keys (RTL aware), Home/End, automatic activation.
- `id`, `name`, `aria-*`, `disabled` and other attributes are forwarded to the inner control.

## Validation

In an isolated scratch project with `svelte@5.60` and `svelte-check@4`: all 13 `.svelte` files compile with `svelte/compiler` (0 warnings) and `svelte-check` reports 0 errors and 0 warnings.
Not exercised in a browser test suite and not tested inside SvelteKit.

## Limitations

No overlays, no form-library integration, no Base UI behavior.
