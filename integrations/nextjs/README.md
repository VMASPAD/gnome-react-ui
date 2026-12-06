# gnome-ui + Next.js (App Router)

This is a short guide, not a full project: the documentation site in this repository (`app/`) is itself a Next.js 16 App Router
app that uses gnome-ui.

## 1. Install

```bash
npm i gnome-ui
npm i -D tailwindcss @tailwindcss/postcss
```

`postcss.config.mjs`:

```js
export default { plugins: { "@tailwindcss/postcss": {} } };
```

## 2. Styles (`app/globals.css`)

```css
@import "tailwindcss";
@source "../node_modules/gnome-ui/dist";
@custom-variant dark (&:is(.dark *));

@theme inline {
  --font-sans: var(--font-ubuntu), "Ubuntu", ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-ubuntu-mono), "Ubuntu Mono", ui-monospace, monospace;
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-border: var(--border);
  --color-ring: var(--ring);
  /* ...the full list is in ../vite-react/src/index.css */
}

/* :root { --background: ...; } and .dark { ... } token blocks: copy them from ../vite-react/src/index.css */
```

`integrations/vite-react/src/index.css` holds the complete, tested `@theme inline` mapping and token blocks (`:root`, `.dark`,
`[data-theme]`), copied from this repository's `app/global.css`. `@source` is harmless with 1.9.x (the package ships no Tailwind
classes) and future-proof.

## 3. Ubuntu fonts (`app/layout.tsx`)

```tsx
import "./globals.css";
import { Ubuntu, Ubuntu_Mono } from "next/font/google";

const ubuntu = Ubuntu({ variable: "--font-ubuntu", subsets: ["latin"], weight: ["300", "400", "500", "700"], display: "swap" });
const ubuntuMono = Ubuntu_Mono({ variable: "--font-ubuntu-mono", subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${ubuntu.variable} ${ubuntuMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
```

## 4. Use the components

The gnome-ui component modules carry the `'use client'` directive, so you can import them directly from Server Components, as long as you
only pass serializable props:

```tsx
// app/page.tsx (Server Component)
import { Button } from "gnome-ui/button";

export default function Page() {
  return <Button className="h-9 rounded-xl bg-primary px-4 text-primary-foreground">Save</Button>;
}
```

Add `'use client'` to **your own** file when you need state, event handlers or compound components that take functions:

```tsx
"use client";
import { Dialog } from "gnome-ui/dialog";
```

## `transpilePackages`?

Not needed. A minimal App Router app (Server Component using `gnome-ui/button`, Client Component using `gnome-ui/dialog`,
Tailwind v4 via `@tailwindcss/postcss`) passed `next build` with no `next.config` options.
Verified with `gnome-ui@1.9.7`, `next@16.5.0`, `tailwindcss@4.3`, `react@19`.
Next.js Pages Router was not tested.
