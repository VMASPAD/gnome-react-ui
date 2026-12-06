# gnome-ui integrations

Example projects and reference implementations for using gnome-ui outside the docs site. Nothing here is published to npm: copy what you need.

> **Why not a Vue, Svelte or Angular package?** gnome-ui's behavior (focus management, positioning, keyboard handling, state machines) comes from [Base UI](https://base-ui.com), which only exists for React. For other frameworks we ship the **look** (one framework-free stylesheet) and small **reference components** that implement the accessibility patterns by hand. They are honest about what they do not cover.

## Support matrix

| Framework | Level | What it includes | How it was validated | Limitations |
| :--- | :--- | :--- | :--- | :--- |
| React 19+ | **Native** | The `gnome-ui` npm package | The docs site and the example projects below | Components are headless: you add Tailwind classes and tokens |
| Next.js (App Router) | **Native** | [`nextjs/`](./nextjs) setup guide (Tailwind v4, tokens, `next/font`, `'use client'` rules) | Minimal app built with `next build` (Next.js 16.5, `gnome-ui@1.9.7`); the docs site runs on Next.js 16 | Pages Router not tested |
| Vite + React | **Native** | [`vite-react/`](./vite-react) project (Tailwind v4, tokens, Button, Dialog, Tabs) | `tsc --noEmit` and `vite build` pass (Vite 7, `gnome-ui@1.9.7`) | Client-side rendering only |
| Remix v2 | **Native** | [`remix/`](./remix): Remix v2 is React Router v7, framework mode with SSR | `react-router typegen`, `tsc`, `react-router build`; server returned HTTP 200 with rendered markup | `gnome-ui@1.9.7` needs `ssr.noExternal: ["gnome-ui"]`. Remix 3 is a different, non-React framework and is not supported |
| React Router 7+ | **Native** | Same project as Remix, framework mode | Same as above (`react-router@8.5`) | Same note on `ssr.noExternal` |
| Vue 3 | **Reference implementation (CSS + components, not Base UI behavior)** | [`vue/`](./vue): 13 SFCs (Button, Badge, Card parts, Input, Switch, Checkbox, Tabs) | `@vue/compiler-sfc` compiles all files; `vue-tsc --noEmit` passes | No overlays; no browser tests; not tried in Nuxt |
| Svelte 5 | **Reference implementation (CSS + components, not Base UI behavior)** | [`svelte/`](./svelte): 13 components with runes | `svelte/compiler` with 0 warnings; `svelte-check` with 0 errors | Svelte 5 only; no overlays; not tried in SvelteKit |
| Angular 20+ | **Reference implementation (CSS + components, not Base UI behavior)** | [`angular/`](./angular): standalone directives and signal components | `ngc` with `strictTemplates` (Angular 22), 0 errors | Not bundled with the Angular CLI or run in a browser; switch has no `ControlValueAccessor` |
| Flutter | **Theme only** | [`flutter/`](./flutter) guide for [`public/gnome_theme.dart`](../public/gnome_theme.dart) (Material 3 `ThemeData`) | `flutter analyze` (no errors) and a widget test with both themes | No widgets; not run on a device; bundle the Ubuntu font yourself |

Plain HTML or any other web stack: use [`css/`](./css) (`public/gnome-ui.css`) directly.

The same matrix, with more detail, is published at https://gnome-react-ui.vercel.app/docs/frameworks.

## Folders

| Folder | Contents |
| :--- | :--- |
| [`css/`](./css) | README and `example.html` for `public/gnome-ui.css` (tokens plus `gnome-*` classes, no framework) |
| [`vite-react/`](./vite-react) | Vite + React 19 + Tailwind v4 project |
| [`remix/`](./remix) | React Router v7 framework mode (Remix v2 successor) with SSR |
| [`nextjs/`](./nextjs) | Next.js App Router setup guide |
| [`vue/`](./vue), [`svelte/`](./svelte), [`angular/`](./angular) | Reference components |
| [`flutter/`](./flutter) | Flutter theme guide |

## Keeping the tokens in sync

The design tokens live in [`app/global.css`](../app/global.css). `public/gnome-ui.css` is generated from it (`node scripts/generate-gnome-ui-css.mjs`); the `index.css`/`app.css` of the Vite and Remix examples and `public/gnome_theme.dart` are manual copies. When a token changes, regenerate and update the copies in the same pull request.

These folders are excluded from the root TypeScript project (`tsconfig.json`): each example has its own `tsconfig.json` and `package.json` and is installed and built on its own.
