# gnome-ui + React Router (the successor of Remix v2)

React Router **framework mode** (SSR) with `gnome-ui` and Tailwind CSS v4.

> **Remix naming.** Remix v2 (`@remix-run/react`, last release 2.17) was merged into **React Router v7**; React Router's
> framework mode is the supported path for Remix v2 apps (`react-router` + `@react-router/dev`). The npm package `remix`
> at v3 is a different, non-React framework (`@remix-run/component`), so `gnome-ui` does not apply to it.
> This example uses the same API as the official `create-react-router` template.

## Run

```bash
npm install
npm run dev         # react-router dev
npm run typecheck   # react-router typegen && tsc
npm run build       # react-router build
npm run start       # react-router-serve ./build/server/index.js
```

## What matters

| File | Purpose |
| :--- | :--- |
| `react-router.config.ts` | `ssr: true` (server rendering). |
| `vite.config.ts` | `reactRouter()` + `@tailwindcss/vite`, and **`ssr.noExternal: ["gnome-ui"]`** (see below). |
| `app/routes.ts` | Route config: `index("routes/home.tsx")`. |
| `app/root.tsx` | `Layout`, `Links`, `Meta`, `Scripts`, Ubuntu font link, imports `./app.css`. |
| `app/app.css` | Tailwind v4 entry, `@source`, dark variant and design tokens. |
| `app/routes/home.tsx` | `Button`, `Switch`, `Dialog` from `gnome-ui/*`. |

### Why `ssr.noExternal`

`gnome-ui@1.9.7` publishes ES modules with extensionless relative imports (`./Button`). Bundlers resolve them, but Node's native
ESM loader does not, so the SSR server crashes with `Cannot find module .../button/Button` if Vite leaves the package
external. Bundling it (`ssr.noExternal: ["gnome-ui"]`) fixes that. Vite SPA builds and Next.js App Router are not affected.

### `'use client'`

Not needed in React Router: every route module is rendered on the server and hydrated on the client.

## Dark mode and accent themes

Add the `dark` class and/or `data-theme="cyan"` (etc.) to `<html>`; tokens live in `app/app.css`.

## Verified

With `gnome-ui@1.9.7`, `react-router@8.5.3`, `@react-router/dev@8.5.3`, `vite@8.4`, `tailwindcss@4.3`, `react@19.3`:
`react-router typegen`, `tsc` and `react-router build` exit 0, and `react-router-serve` returned HTTP 200 with server-rendered
gnome-ui markup (`<button type="button" ...>`, `role="switch"`).
