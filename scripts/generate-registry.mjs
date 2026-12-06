#!/usr/bin/env node
/**
 * Generates `public/registry.json`: a machine-readable index of every gnome-ui component.
 *
 * Inputs (all read-only):
 *   content/docs/components/*.mdx          title, description, import statements, demos, a11y, keyboard
 *   content/docs/components/meta.json      category (the "---Category---" separators) and order
 *   data/components/<dir>/index.ts         exported names (namespace or named exports)
 *   data/components/<dir>/index.parts.ts   parts of compound components (Root, Trigger, Popup, ...)
 *   package/gnome-ui/package.json          package name and version
 *   app/global.css                         accent theme names
 *
 * Usage:
 *   node scripts/generate-registry.mjs          write public/registry.json
 *   node scripts/generate-registry.mjs --check  exit 1 if public/registry.json is out of date
 *
 * The output is deterministic (no timestamps). The site URL comes from NEXT_PUBLIC_SITE_URL
 * (default https://gnome-react-ui.vercel.app); keep the default when committing the file.
 * No dependencies beyond Node.js.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://gnome-react-ui.vercel.app').replace(/\/+$/, '');
const REPO_URL = 'https://github.com/VMASPAD/gnome-react-ui';
const OUT = path.join(ROOT, 'public/registry.json');

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(ROOT, p));

function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error('missing frontmatter');
  const out = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('"')) v = JSON.parse(v);
    out[kv[1]] = v;
  }
  return out;
}

/** Names exported by `export { A, B as C } from '...'` statements (value exports only). */
function namedExports(src) {
  const names = [];
  for (const m of src.matchAll(/export\s*\{([^}]*)\}\s*from\s*['"][^'"]+['"]/g)) {
    for (const spec of m[1].split(',').map((s) => s.trim()).filter(Boolean)) {
      if (spec.startsWith('type ')) continue;
      const parts = spec.split(/\s+as\s+/);
      names.push((parts[1] || parts[0]).trim());
    }
  }
  return names;
}

function componentInfo(dir) {
  const indexPath = `data/components/${dir}/index.ts`;
  if (!exists(indexPath)) return null;
  const idx = read(indexPath);
  const ns = idx.match(/export\s+\*\s+as\s+(\w+)\s+from\s+['"]\.\/index\.parts['"]/);
  if (ns) {
    const partsPath = `data/components/${dir}/index.parts.ts`;
    const names = exists(partsPath) ? namedExports(read(partsPath)) : [];
    return {
      exportName: ns[1],
      kind: 'namespace',
      parts: names.filter((n) => /^[A-Z]/.test(n)),
      utilities: names.filter((n) => /^[a-z]/.test(n)).map((n) => `${ns[1]}.${n}`),
    };
  }
  const names = namedExports(idx);
  return { exportName: names[0] || null, kind: 'named', parts: names, utilities: [] };
}

function section(body, heading) {
  const re = new RegExp(`^## ${heading}\\s*$`, 'm');
  const m = re.exec(body);
  if (!m) return '';
  const rest = body.slice(m.index + m[0].length);
  const next = rest.search(/^## /m);
  return next === -1 ? rest : rest.slice(0, next);
}

const meta = JSON.parse(read('content/docs/components/meta.json'));
const categoryOf = {};
let currentCategory = null;
const order = [];
for (const entry of meta.pages) {
  const sep = entry.match(/^---(.*)---$/);
  if (sep) { currentCategory = sep[1]; continue; }
  if (entry === 'index') continue;
  categoryOf[entry] = currentCategory;
  order.push(entry);
}

const pkg = JSON.parse(read('package/gnome-ui/package.json'));
const files = fs.readdirSync(path.join(ROOT, 'content/docs/components')).filter((f) => f.endsWith('.mdx') && f !== 'index.mdx');
const components = [];
const problems = [];

for (const file of files) {
  const slug = file.replace(/\.mdx$/, '');
  const src = read(`content/docs/components/${file}`);
  const fm = frontmatter(src);
  const body = src.replace(/^---\n[\s\S]*?\n---\n/, '');

  // import statements from the "Installation" section
  const install = section(body, 'Installation');
  const imports = [];
  for (const m of install.matchAll(/import\s+\{([^}]+)\}\s+from\s+'(gnome-ui\/[a-z0-9-]+)';/g)) {
    imports.push({ names: m[1].split(',').map((s) => s.trim()).filter(Boolean), module: m[2] });
  }
  if (!imports.length) { problems.push(`${file}: no gnome-ui import in the Installation section`); continue; }
  const primary = imports[0];
  const dir = primary.module.replace('gnome-ui/', '');
  const info = componentInfo(dir);
  if (!info) { problems.push(`${file}: data/components/${dir}/index.ts not found`); continue; }

  const importStatement = imports
    .map((i) => `import { ${i.names.join(', ')} } from '${i.module}';`)
    .join('\n');

  const demos = [...body.matchAll(/<ComponentPreview[^>]*>\s*<([A-Za-z]+)\.(\w+)\s*\/>/g)].map((m) => m[2]);
  const a11y = section(body, 'Accessibility').split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2).trim());
  const keyboard = [];
  for (const l of section(body, 'Keyboard interactions').split('\n')) {
    if (!l.startsWith('|') || /^\|\s*:?-/.test(l) || /^\|\s*Key\s*\|/.test(l)) continue;
    const cells = l.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length === 2) keyboard.push({ keys: cells[0].replace(/<\/?kbd>/g, ''), action: cells[1] });
  }
  const lucide = /from 'lucide-react'/.test(body);

  components.push({
    name: info.exportName || slug,
    slug,
    title: fm.title,
    description: fm.description,
    category: categoryOf[slug] || null,
    import: importStatement,
    importPath: primary.module,
    exports: info.kind === 'named' ? info.parts : [info.exportName],
    parts: info.kind === 'namespace' ? info.parts : [],
    utilities: info.utilities,
    docsUrl: `${SITE_URL}/docs/components/${slug}`,
    markdownUrl: `${SITE_URL}/docs/components/${slug}.mdx`,
    sourcePath: `data/components/${dir}`,
    sourceUrl: `${REPO_URL}/tree/main/data/components/${dir}`,
    dependencies: {
      npm: ['gnome-ui', 'react', 'react-dom'],
      components: imports.slice(1).map((i) => i.module),
      examples: lucide ? ['lucide-react'] : [],
    },
    demos,
    accessibility: a11y,
    keyboard,
  });
}

components.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
const unlisted = components.filter((c) => !order.includes(c.slug)).map((c) => c.slug);
if (unlisted.length) problems.push(`components missing from content/docs/components/meta.json: ${unlisted.join(', ')}`);
const missingFiles = order.filter((s) => !files.includes(`${s}.mdx`));
if (missingFiles.length) problems.push(`meta.json lists pages without a file: ${missingFiles.join(', ')}`);

const css = read('app/global.css');
const themes = [...new Set([...css.matchAll(/:root\[data-theme="([a-z-]+)"\]/g)].map((m) => m[1]))];

const registry = {
  schemaVersion: 1,
  name: pkg.name,
  version: pkg.version,
  description: 'Machine-readable index of the gnome-ui components. Generated by scripts/generate-registry.mjs; do not edit by hand.',
  homepage: SITE_URL,
  repository: REPO_URL,
  license: pkg.license || 'MIT',
  install: `npm i ${pkg.name}`,
  peerDependencies: pkg.peerDependencies || {},
  usage: {
    importPattern: "import { <Export> } from 'gnome-ui/<entry>'",
    note: 'Components are headless (Base UI based): style them with className and the semantic CSS tokens. Compound components expose parts as a namespace, for example Dialog.Root, Dialog.Trigger, Dialog.Popup.',
  },
  styles: {
    tokensDoc: `${SITE_URL}/docs/theming-and-tokens`,
    frameworkFreeCss: `${SITE_URL}/gnome-ui.css`,
    darkModeClass: 'dark',
    themeAttribute: 'data-theme',
    themes,
  },
  docs: {
    llmsTxt: `${SITE_URL}/llms.txt`,
    llmsFullTxt: `${SITE_URL}/llms-full.txt`,
    markdownPattern: `${SITE_URL}/docs/<page>.mdx`,
    frameworks: `${SITE_URL}/docs/frameworks`,
    ai: `${SITE_URL}/docs/ai`,
    agentsMd: `${REPO_URL}/blob/main/AGENTS.md`,
  },
  componentCount: components.length,
  components,
};

const json = JSON.stringify(registry, null, 2) + '\n';

if (problems.length) {
  console.error(problems.map((p) => `registry: ${p}`).join('\n'));
  process.exit(1);
}
if (CHECK) {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (current !== json) {
    console.error('public/registry.json is out of date. Run: node scripts/generate-registry.mjs');
    process.exit(1);
  }
  console.log(`registry: up to date (${components.length} components)`);
} else {
  fs.writeFileSync(OUT, json);
  console.log(`registry: wrote public/registry.json (${components.length} components)`);
}
