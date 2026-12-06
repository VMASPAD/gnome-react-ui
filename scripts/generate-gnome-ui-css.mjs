#!/usr/bin/env node
/**
 * Generates `public/gnome-ui.css` (framework-free tokens + `gnome-*` component classes).
 *
 *   tokens      <- app/global.css (:root, .dark and the [data-theme] blocks; --sidebar-* tokens are skipped)
 *   components  <- integrations/css/src/components.css (hand-written, edit it there)
 *
 * Usage:
 *   node scripts/generate-gnome-ui-css.mjs          write public/gnome-ui.css
 *   node scripts/generate-gnome-ui-css.mjs --check  exit 1 if public/gnome-ui.css is out of date
 * Run it whenever a token in app/global.css changes. No dependencies beyond Node.js.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public/gnome-ui.css');
const CHECK = process.argv.includes('--check');
const src = fs.readFileSync(path.join(ROOT, 'app/global.css'), 'utf8');
const comp = fs.readFileSync(path.join(ROOT, 'integrations/css/src/components.css'), 'utf8');
const block = (re) => { const m = src.match(re); if (!m) throw new Error('no block '+re); return m[1]; };
const decls = (body) => [...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(m => [m[1], m[2].trim()]);
const root = decls(block(/^:root\s*\{([\s\S]*?)^\}/m));
const dark = decls(block(/^\.dark\s*\{([\s\S]*?)^\}/m));
const keep = (d) => d.filter(([k]) => !k.startsWith('--sidebar'));
const fmt = (d, ind='  ') => d.map(([k,v]) => `${ind}${k}: ${v};`).join('\n');
const names = [...src.matchAll(/^:root\[data-theme="([\w-]+)"\]/gm)].map(m => m[1]);
const themeKeys = ['--primary','--primary-foreground','--ring','--accent-foreground','--chart-1'];
const th = (sel, name, kind) => {
  const re = new RegExp('^'+(kind==='dark'?'\\.dark':':root')+'\\[data-theme="'+name+'"\\]\\s*\\{([\\s\\S]*?)^\\}','m');
  const d = decls(block(re)).filter(([k]) => themeKeys.includes(k));
  return `${sel} { ${d.map(([k,v]) => `${k}: ${v};`).join(' ')} }`;
};
let out = `/*! gnome-ui.css — framework-agnostic GNOME / Ubuntu design tokens + reference component styles.
 *  Source of truth for tokens: app/global.css (copied verbatim; sidebar-* tokens omitted: docs-site only).
 *  Usage: <html class="gnome-root"> (+ class="dark" and/or data-theme="cyan|green|red|...").
 *  Components use the \`gnome-*\` prefix. State is read from native/ARIA attributes and the same
 *  data-* attributes Base UI emits (data-checked, data-disabled, data-selected, data-open ...).
 *  Requires oklch() and color-mix() (all evergreen browsers since 2023). MIT licensed. */

/* ==========================================================================
   Tokens — light (default)
   ========================================================================== */
:root {
${fmt(keep(root))}
  --font-sans: "Ubuntu", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Ubuntu Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  color-scheme: light;
}

/* Tokens — dark (class="dark" or data-color-scheme="dark") */
.dark, [data-color-scheme="dark"] {
${fmt(keep(dark))}
  color-scheme: dark;
}

/* Tokens — follow the OS when no explicit choice was made (opt out with class="light") */
@media (prefers-color-scheme: dark) {
  :root:not(.light, [data-color-scheme="light"]) {
${fmt(keep(dark), '    ')}
    color-scheme: dark;
  }
}

/* ==========================================================================
   Color themes — <html data-theme="cyan">; works with .dark and the OS preference
   ========================================================================== */
`;
for (const n of names) out += th(`:root[data-theme="${n}"]`, n, 'light') + '\n';
out += '\n';
for (const n of names) out += th(`.dark[data-theme="${n}"], [data-color-scheme="dark"][data-theme="${n}"]`, n, 'dark') + '\n';
out += '\n@media (prefers-color-scheme: dark) {\n';
for (const n of names) out += '  ' + th(`:root:not(.light, [data-color-scheme="light"])[data-theme="${n}"]`, n, 'dark') + '\n';
out += '}\n\n' + comp;
if (CHECK) {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== out) {
    console.error('public/gnome-ui.css is out of date. Run: node scripts/generate-gnome-ui-css.mjs');
    process.exit(1);
  }
  console.log(`gnome-ui.css: up to date (${names.length} themes)`);
} else {
  fs.writeFileSync(OUT, out);
  console.log(`gnome-ui.css: wrote public/gnome-ui.css (${names.length} themes: ${names.join(', ')})`);
}
