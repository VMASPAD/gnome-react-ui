# CLAUDE.md

Read [AGENTS.md](./AGENTS.md) first: it is the single source of truth for the repository layout, commands, conventions and the checklist for adding a component. This file only adds what is useful to Claude Code specifically.

## Essentials

- `data/` is the source of truth; `package/gnome-ui/src`, `package/gnome-ui/dist`, `.source/`, `.next/` and `public/registry.json` are generated. Never edit them by hand.
- Verify before saying "done": `npm run typecheck`, `npm test`, `node scripts/sync-package.mjs --check`, `node scripts/generate-registry.mjs --check`, `node scripts/check-docs-links.mjs` (and `npm run build` for site changes).
- Package imports are `gnome-ui/<component>`. Components are headless; style with Tailwind v4 classes and semantic tokens.
- Do not run several `next` processes at once (shared `.next/`).

## Reading the docs as an agent

- Index: `/llms.txt`; one page as Markdown: `/docs/<page>.mdx`; machine-readable components: `/registry.json`.
- Locally the same content lives in `content/docs/**/*.mdx` and `public/registry.json`.

## When editing documentation

- No `# Title` in the page body, `description` between 50 and 160 characters and unique, sections in the order listed in AGENTS.md.
- Never promise unsupported things: no Vue/Svelte/Angular port of the package, no CLI, Flutter is theme only.
- Keep claims verifiable: read the component source (`data/components/<name>`) before describing roles, props or keyboard behavior.
