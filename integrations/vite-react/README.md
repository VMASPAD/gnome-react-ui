# gnome-ui + Vite + React

Minimal client-side React 19 app using `gnome-ui` with Tailwind CSS v4.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc --noEmit && vite build
```

## What matters

| File | Purpose |
| :--- | :--- |
| `vite.config.ts` | Registers `@vitejs/plugin-react` and `@tailwindcss/vite` (no `tailwind.config.js` in Tailwind v4). |
| `src/index.css` | `@import "tailwindcss"`, `@source` for `node_modules/gnome-ui/dist`, the `dark` custom variant, the `@theme inline` colour mapping and the design tokens (`:root`, `.dark`, `[data-theme]`). |
| `src/App.tsx` | `Button`, `Dialog` and `Tabs` imported from `gnome-ui/button`, `gnome-ui/dialog`, `gnome-ui/tabs`. |
| `index.html` | Loads the Ubuntu / Ubuntu Mono fonts from Google Fonts. |

The components are headless: they render accessible markup and `data-*` state attributes, and you style them with Tailwind
classes that use the semantic tokens (`bg-primary`, `border-border`, `text-muted-foreground`, ...).

`@source "../node_modules/gnome-ui/dist"` makes Tailwind scan the package. The 1.9.x build ships no Tailwind classes, so it is
harmless today, but it keeps your build correct if a future version does.

## Dark mode and accent themes

- Dark mode: add the `dark` class to `<html>` (see the toggle in `App.tsx`).
- Accent colour: set `data-theme="cyan"` (or `green`, `red`, `violet`, `rose`, `indigo`, `teal`, `emerald`, `amber`, `fuchsia`, `lime`, ...) on `<html>`.

The token values in `src/index.css` are copied from `app/global.css` in the gnome-react-ui repository.

## Verified

Built with `gnome-ui@1.9.7`, `vite@7.3`, `tailwindcss@4.3`, `react@19.3`, `typescript@5.9`:
`npx tsc --noEmit` exits 0 and `npx vite build` succeeds.
