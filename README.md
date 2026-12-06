<div align="center">

<img src="https://gnome-react-ui.vercel.app/icon.svg" alt="gnome-ui" width="64" height="64" />

# gnome-ui

**Accessible React components with GNOME and Ubuntu Orange design tokens.**

Headless components built on Base UI, styled with Tailwind CSS and CSS variables. Open source.

[![npm version](https://img.shields.io/npm/v/gnome-ui?color=%23E95420&labelColor=%231a1a2e&style=flat-square)](https://www.npmjs.com/package/gnome-ui)
[![License](https://img.shields.io/badge/license-MIT-blue?color=%23E95420&labelColor=%231a1a2e&style=flat-square)](./LICENSE)
[![Built with Base UI](https://img.shields.io/badge/built%20with-Base%20UI-orange?color=%23E95420&labelColor=%231a1a2e&style=flat-square)](https://base-ui.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-native-3178C6?labelColor=%231a1a2e&style=flat-square)](https://www.typescriptlang.org)

[Website](https://gnome-react-ui.vercel.app) · [Documentation](https://gnome-react-ui.vercel.app/docs) · [Frameworks](https://gnome-react-ui.vercel.app/docs/frameworks) · [Report a bug](https://github.com/VMASPAD/gnome-react-ui/issues)

</div>

<img src="./image.png" alt="gnome-ui documentation site" />

---

## What is gnome-ui?

gnome-ui brings the look of the [GNOME Human Interface Guidelines](https://developer.gnome.org/hig/) to the web. It is an **npm package of headless React components** derived from [Base UI](https://base-ui.com), plus a **design-token system** in the Ubuntu/Yaru palette: Ubuntu Orange as the accent, aubergine for dark surfaces and a warm off-white for light mode.

How you use it:

- **Install the package** (`npm i gnome-ui`) and import each component from its own entry point (`gnome-ui/button`, `gnome-ui/dialog`, ...).
- **Style it with Tailwind CSS v4** classes that use the tokens (`bg-primary`, `text-foreground`, `border-border`). The docs show a complete styled example for every component.
- **Not a React app?** The framework-free [`gnome-ui.css`](./public/gnome-ui.css) and the reference components in [`integrations/`](./integrations) give you the same look in Vue, Svelte and Angular, and `gnome_theme.dart` themes a Flutter app. See the compatibility table below for exactly what each one covers.

## Quick start

```bash
npm i gnome-ui
```

```tsx
import { Dialog } from "gnome-ui/dialog";

export function Example() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="h-9 rounded-xl bg-primary px-4 text-primary-foreground">Open dialog</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 bg-black/40" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-popover p-6 text-popover-foreground">
          <Dialog.Title>Hello, GNOME</Dialog.Title>
          <Dialog.Description>A modal dialog with focus trapping and an accessible name.</Dialog.Description>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
```

You also need Tailwind CSS v4 and the tokens in your CSS. The step-by-step setup is in [Getting started](https://gnome-react-ui.vercel.app/docs/getting-started).

## Requirements

| Dependency | Version |
| :--- | :--- |
| React and React DOM | 19 or newer (peer dependencies) |
| Tailwind CSS | 4 (the examples use v4 syntax: `@import "tailwindcss"`, `@theme inline`, `@source`) |
| TypeScript | 5 recommended (the package ships types) |

## Compatibility

| Framework | Level | What you get | Validated by |
| :--- | :--- | :--- | :--- |
| React, Next.js (App Router), Vite, Remix v2 / React Router v7 | **Native** | The full `gnome-ui` package | The docs site itself; example projects in [`integrations/`](./integrations) checked with `tsc`, `vite build` and `react-router build`, and a minimal Next.js app built with `next build` |
| Vue 3, Svelte 5, Angular | **Reference implementation (CSS + components, not Base UI behavior)** | `gnome-ui.css` and copy-and-paste components (button, badge, card, input, switch, checkbox, tabs) | Compiled and type-checked with `@vue/compiler-sfc` and `vue-tsc`, `svelte/compiler` and `svelte-check`, `ngc`. Not run in browser tests. No overlays |
| Flutter | **Theme only** | `public/gnome_theme.dart`, a Material 3 `ThemeData` with the gnome-ui colors | `flutter analyze` (no errors) and a widget test. No widgets |

Base UI is React-only, so Vue, Svelte and Angular cannot reuse its behavior. Details, limitations and setup guides: [docs/frameworks](https://gnome-react-ui.vercel.app/docs/frameworks).

## Components

**40 components**, each documented with live previews, API tables, accessibility and keyboard notes.

| Category | Components |
| :--- | :--- |
| Actions | Button, Toggle (and Toggle Group), Toolbar |
| Forms | Field, Fieldset, Form, Label, Input, Textarea, Number Field, Checkbox, Radio, Switch, Slider, Select, Combobox, Autocomplete |
| Display | Avatar, Badge, Card, Meter, Progress, Separator |
| Navigation | Breadcrumb, Pagination, Tabs, Navigation Menu, Menubar, Menu, Context Menu |
| Overlays | Dialog, Alert Dialog, Drawer, Popover, Preview Card, Tooltip, Toast |
| Layout and disclosure | Accordion, Collapsible, Scroll Area |

Browse them at [gnome-react-ui.vercel.app/docs/components](https://gnome-react-ui.vercel.app/docs/components).

## Theming

Components read semantic CSS variables in OKLCH. The defaults follow the Ubuntu/Yaru palette:

```css
:root {
  --primary: oklch(0.61 0.18 35); /* Ubuntu Orange */
  --primary-foreground: oklch(0.98 0 0);
  --background: oklch(0.985 0.002 74);
  --foreground: oklch(0.25 0.01 300);
  --border: oklch(0.85 0.01 300);
  --ring: oklch(0.61 0.18 35);
}

.dark {
  --background: oklch(0.17 0.02 330); /* aubergine */
  --foreground: oklch(0.97 0 0);
  --border: oklch(0.38 0.02 330);
}
```

Dark mode is the `dark` class on `<html>`. Fifteen accent themes are available with `data-theme="violet"` (and `cyan`, `green`, `red`, `teal`, ...). The full token set is in [`app/global.css`](./app/global.css) and documented in [Theming and tokens](https://gnome-react-ui.vercel.app/docs/theming-and-tokens).

## For AI assistants

The docs are published in machine-readable forms:

| Resource | Purpose |
| :--- | :--- |
| [`/llms.txt`](https://gnome-react-ui.vercel.app/llms.txt) | Short index with links to every page as Markdown |
| [`/llms-full.txt`](https://gnome-react-ui.vercel.app/llms-full.txt) | All pages in a single Markdown file |
| `/docs/<page>.mdx` | Any docs page as Markdown, for example `/docs/components/Button.mdx` |
| [`/registry.json`](https://gnome-react-ui.vercel.app/registry.json) | JSON index of components: imports, parts, dependencies, accessibility, keyboard |
| [`AGENTS.md`](./AGENTS.md) and [`CLAUDE.md`](./CLAUDE.md) | Repository guide for coding agents |

Prompts and setup for Claude, Cursor and Copilot: [docs/ai](https://gnome-react-ui.vercel.app/docs/ai).

## Repository layout

| Path | What it is |
| :--- | :--- |
| `data/components` | Source of truth of every component (edit here) |
| `data/docs/demos` | Live examples used by the docs |
| `package/gnome-ui` | The npm package, generated from `data/` by `scripts/sync-package.mjs` |
| `content/docs` | MDX documentation |
| `app`, `components`, `lib` | The docs site (Next.js App Router, Fumadocs, Tailwind v4) |
| `integrations` | Example projects and reference components per framework |
| `public` | `gnome-ui.css`, `gnome_theme.dart`, `registry.json` |

## Development

```bash
npm install
npm run dev              # docs site at http://localhost:3000
npm run typecheck        # site, library and tests
npm test                 # Vitest
npm run sync:package     # regenerate package/gnome-ui/src from data/
npm run build:package    # sync, compile and verify the npm package
npm run build            # production build of the docs site
node scripts/generate-registry.mjs   # regenerate public/registry.json
node scripts/generate-gnome-ui-css.mjs   # regenerate public/gnome-ui.css after a token change
node scripts/check-docs-links.mjs    # check internal links in content/
```

Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

## Roadmap

- [x] Themes page and 15 accent themes
- [x] Card, Badge, Breadcrumb, Pagination components
- [x] RTL support (`DirectionProvider` and logical properties)
- [x] Reference components for Vue, Svelte and Angular; Flutter theme
- [x] `llms.txt`, per-page Markdown and component registry
- [ ] Page blocks
- [ ] CLI (`npx gnome-ui init` and `add`), **planned, not available yet**: today you install the npm package

## License

MIT © gnome-ui contributors. See [LICENSE](./LICENSE).
