# AGENTS.md

Guide for AI coding agents (Claude Code, Codex, Cursor, Copilot, ...) working on this repository. Humans can read it too. `CLAUDE.md` points here.

## What this project is

**gnome-ui**: headless, accessible React components derived from [Base UI](https://base-ui.com), with GNOME / Ubuntu Orange design tokens, published to npm as `gnome-ui`. This repository holds the component source, the npm package build, the documentation site (Next.js 16 App Router, Fumadocs MDX, Tailwind CSS v4) and per-framework integrations.

- Public docs: https://gnome-react-ui.vercel.app/docs
- Docs for LLMs: `/llms.txt`, `/llms-full.txt`, `/docs/<page>.mdx`, `/registry.json`
- Repository: https://github.com/VMASPAD/gnome-react-ui

## Repository map

| Path | Role | Edit? |
| :--- | :--- | :--- |
| `data/components/<name>/` | **Source of truth** of every component (`index.ts`, `index.parts.ts` for compound components) | Yes |
| `data/lib/` | Shared helpers (`cn`, hooks, store) | Yes |
| `data/docs/demos/<name>/index.tsx` | Live demos shown in the docs (export names like `ButtonDefault`) | Yes |
| `content/docs/**/*.mdx`, `meta.json` | Documentation pages and sidebar order | Yes |
| `mdx-components.tsx` | Registers demo namespaces for MDX (`<Button.ButtonDefault />`) | Yes, when adding demos |
| `app/`, `components/`, `lib/` | Docs site (routes, layout, UI, `lib/source.ts`) | Yes |
| `app/global.css` | Design tokens (`:root`, `.dark`, `[data-theme]`) | Yes, carefully |
| `public/gnome-ui.css` | **Generated** by `scripts/generate-gnome-ui-css.mjs` from `app/global.css` tokens plus `integrations/css/src/components.css` (edit the component classes there) | No |
| `public/gnome_theme.dart` | Flutter theme | Yes |
| `public/registry.json` | **Generated** by `scripts/generate-registry.mjs` | No |
| `integrations/` | Example projects: `vite-react`, `remix`, `nextjs` (README), `vue`, `svelte`, `angular`, `css`, `flutter` | Yes |
| `package/gnome-ui/src/` | **Generated** from `data/` by `scripts/sync-package.mjs` | **No** |
| `package/gnome-ui/dist/` | **Generated** build output | **No** |
| `.source/`, `.next/` | **Generated** by fumadocs-mdx and Next.js | **No** |
| `tests/` | Vitest suite (own components and wrappers) | Yes |

Data flow: `data/components` and `data/lib` → `node scripts/sync-package.mjs` → `package/gnome-ui/src` → `tsc` → `package/gnome-ui/dist` → npm.

## Commands

Run from the repository root. Use these exact commands.

| Task | Command |
| :--- | :--- |
| Install | `npm install` (also runs `fumadocs-mdx`, which generates `.source/`) |
| Dev server | `npm run dev` (http://localhost:3000) |
| Typecheck site, library and tests | `npm run typecheck` |
| Typecheck with generated Next types | `npm run types:check` |
| Unit tests | `npm test` (`npm run test:watch` for watch mode) |
| Sync the package source from `data/` | `npm run sync:package` (`node scripts/sync-package.mjs --check` fails when out of date) |
| Build and verify the npm package | `npm run build:package` |
| Production build of the docs site | `npm run build` |
| Regenerate the component registry | `node scripts/generate-registry.mjs` (`--check` fails when out of date) |
| Regenerate `public/gnome-ui.css` after a token change | `node scripts/generate-gnome-ui-css.mjs` (`--check` fails when out of date) |
| Check internal links in `content/` | `node scripts/check-docs-links.mjs` |

Do not run `next build`, `next dev` and `next start` at the same time: they share `.next/`.

## Conventions

### Imports

- Consumers import from per-component entry points: `import { Dialog } from 'gnome-ui/dialog'`. In docs and snippets always write `gnome-ui/<component>`, never `@/data/components/...` or `gnome-ui/dist/...`.
- Inside `data/`, use relative imports or `@/data/...`; the sync script rewrites `@/data/...` to relative paths.
- Compound components are exported as a namespace from `index.ts` (`export * as Dialog from './index.parts'`) and parts are named exports of `index.parts.ts` (`export { DialogRoot as Root } ...`). Drawer is exported as `DrawerPreview`.

### Components

- Files that use hooks, state or browser APIs start with `'use client';`.
- Parts render **one element** and forward `ref` and native props. Use `useRenderElement` (Base UI parts) or `useStyledElement` (own components with default Tailwind classes: Badge, Breadcrumb, Card, Label, Pagination) so `render`, function `className`/`style` and state `data-*` attributes keep working.
- Export `Props`/`State` types and use the `Component.Props` namespace pattern already present.
- Controlled and uncontrolled APIs follow Base UI: `value`/`defaultValue`/`onValueChange`, `open`/`defaultOpen`/`onOpenChange`.

### Styling and tokens

- Tailwind CSS **v4** syntax: `@import "tailwindcss"`, `@theme inline`, `@source`, `@custom-variant dark`.
- Use semantic token utilities (`bg-primary`, `text-foreground`, `border-border`, `ring-ring`), never hardcoded colors. Dark mode is the `.dark` class; accent themes are `data-theme="<name>"` on `<html>`.
- Colors are OKLCH. When you change a token in `app/global.css`, run `node scripts/generate-gnome-ui-css.mjs` and update the `public/gnome_theme.dart` colors to match.
- Use logical utilities for RTL (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`).

### Accessibility (non-negotiable)

- Every interactive element has an accessible name; icon-only controls need `aria-label`.
- Keep a visible focus ring (`focus-visible:outline-2 focus-visible:outline-ring`).
- Use native elements or the roles Base UI provides; do not replace them with `div` + click handlers.
- Respect `prefers-reduced-motion` (`motion-reduce:` variants).
- Document accessibility and keyboard interactions on each component page.

### Documentation pages (`content/docs/components/<Name>.mdx`)

- Frontmatter: `title` (unique) and `description` (50 to 160 characters, unique, specific). Nothing else is required.
- **Do not add a `# Title` heading**: the page title is rendered from frontmatter. Use `##` for sections and `###` below.
- Section order: live preview, `## Installation`, `## Usage`, `## Anatomy`, `## Examples` (`###` per example), `## API reference` (`###` per part), `## Accessibility`, `## Keyboard interactions`.
- Examples: `<ComponentPreview title="..." name="..."><NS.DemoName /></ComponentPreview>` followed by a `tsx` code block that is the demo source with imports rewritten to `gnome-ui/<component>` and **no** `Icons.X` prefixes (import icons from `lucide-react`).
- Registered MDX components: those in `mdx-components.tsx` plus Fumadocs defaults (`Cards`, `Card`, `Callout`). Do not use unregistered components. Do not use Fumadocs `Tabs` (the name `Tabs` is the gnome-ui Tabs namespace).
- Escape `{`, `}` and `<` in prose (or put them in code). Internal links must point to existing routes.

## How to add a component

1. Create `data/components/<kebab-name>/` with the component file(s), `index.ts` and, for compound components, `index.parts.ts`. Start client files with `'use client';`.
2. Export it from `data/components/index.ts`.
3. Add tests in `tests/` and run `npm test` (only `tests/**` is collected by Vitest; the upstream tests under `data/` are not runnable here).
4. Run `npm run sync:package`; it creates the `package/gnome-ui/src` copy and the `exports` entry (`gnome-ui/<kebab-name>`).
5. Add demos in `data/docs/demos/<name>/index.tsx` (`"use client"`, exports named `<Component><Variant>`, styled with token classes).
6. Register the demo namespace in `mdx-components.tsx`: `import * as Foo from "./data/docs/demos/foo/index";` and add `Foo: toPlainObject(Foo) as ...` to the returned object. Keep existing export names stable.
7. Write `content/docs/components/<Name>.mdx` following the page structure above and add `"<Name>"` to the right category in `content/docs/components/meta.json`.
8. Run `node scripts/generate-registry.mjs` (it fails when the page lacks an import in `## Installation`), then update the component count in `README.md` and `content/docs/index.mdx` if it changes.
9. Verify: `npm run typecheck && npm test && npm run build:package && node scripts/check-docs-links.mjs && npm run build`.

## Things not to do

- Do not edit `package/gnome-ui/src`, `package/gnome-ui/dist`, `.source/`, `.next/`, `public/registry.json` or `public/gnome-ui.css` by hand.
- Do not run `npm publish` or bump versions unless the maintainer asks; releases use `package/gnome-ui` scripts (`release:check`, `publish:release`).
- Do not claim support for frameworks that do not exist. Base UI behavior is React only: Vue, Svelte and Angular are *reference implementations* (CSS + components), Flutter is *theme only*. The matrix is in `content/docs/frameworks/index.mdx`.
- Do not document commands that do not exist. There is **no** `npx gnome-ui init/add` CLI yet (it is on the roadmap).
- Do not use `npm dlx shadcn ...` instructions; installation is `npm i gnome-ui`.
- Do not hardcode the site URL; use `NEXT_PUBLIC_SITE_URL` (default `https://gnome-react-ui.vercel.app`).
- Do not commit secrets or `.env` files.

## Where to look first

| Question | File |
| :--- | :--- |
| How does a component behave? | `data/components/<name>/` and its page in `content/docs/components/` |
| Which parts does a compound component have? | `data/components/<name>/index.parts.ts` or `public/registry.json` |
| What are the tokens? | `app/global.css`, `content/docs/theming-and-tokens.mdx` |
| Is framework X supported? | `content/docs/frameworks/index.mdx`, `integrations/README.md` |
| How is the package built? | `scripts/sync-package.mjs`, `package/gnome-ui/package.json`, `content/docs/technical-guide.mdx` |
