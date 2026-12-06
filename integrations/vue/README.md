# gnome-ui reference components for Vue 3

> **Reference implementation (CSS + components, not Base UI behavior).** Base UI is React-only, so there is no
> Vue port of `gnome-ui`. These components reproduce the look of gnome-ui with
> [`public/gnome-ui.css`](../../public/gnome-ui.css) and implement the accessibility patterns by hand.
> They are small enough to copy into your project and adapt. They are not published to npm.

## Included

`GnomeButton`, `GnomeBadge`, `GnomeCard` (+ `Header`, `Title`, `Description`, `Content`, `Footer`), `GnomeInput`,
`GnomeSwitch`, `GnomeCheckbox`, `GnomeTabs`. Everything else in `gnome-ui.css` (alert, avatar, progress, tooltip,
breadcrumb, pagination, separator) is plain markup with `gnome-*` classes.

## Use

1. Copy `src/` into your app (for example `src/components/gnome/`) and load the stylesheet once:

```ts
// main.ts
import 'path/to/gnome-ui.css'; // or <link rel="stylesheet" href="https://gnome-react-ui.vercel.app/gnome-ui.css">
```

2. Add `class="gnome-root"` to your app root (and `dark` / `data-theme="violet"` if you want them).

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { GnomeButton, GnomeSwitch, GnomeTabs } from './components/gnome';

const notifications = ref(true);
const tab = ref('overview');
</script>

<template>
  <div style="display: flex; align-items: center; gap: 0.75rem">
    <GnomeSwitch id="notify" v-model="notifications" />
    <label class="gnome-label" for="notify">Notifications</label>
  </div>

  <GnomeTabs v-model="tab" :items="[{ value: 'overview', label: 'Overview' }, { value: 'activity', label: 'Activity' }]" label="Sections">
    <template #overview>Overview content</template>
    <template #activity>Activity content</template>
  </GnomeTabs>

  <GnomeButton variant="outline" size="sm" @click="save">Save</GnomeButton>
</template>
```

A full example is in [`example/App.vue`](./example/App.vue).

## Accessibility notes

- Switch is a real `<button role="switch" aria-checked>`; pair it with `<label for>` or `aria-label`.
- Checkbox is a native `<input type="checkbox">`; `indeterminate` is set as a DOM property.
- Tabs implement the WAI-ARIA tabs pattern: `tablist`/`tab`/`tabpanel`, roving `tabindex`, Arrow keys (RTL aware), Home/End, automatic activation.
- Attributes attached to `GnomeInput`, `GnomeSwitch` and `GnomeCheckbox` (`id`, `name`, `aria-*`, `disabled`...) fall through to the inner control.

## Validation

Compiled and type-checked in an isolated scratch project: `vue@3.5`, `@vue/compiler-sfc` (all 13 SFCs parse and compile) and `vue-tsc --noEmit` (0 errors, includes `example/App.vue`).
Not run in a browser test suite and not tested with Nuxt. `npm run typecheck` works once you install the dev dependencies in this folder.

## Limitations

No overlays (dialog, menu, popover, select, tooltip positioning), no form-library integration, no Base UI behavior or data attributes beyond the ones the CSS reads.
