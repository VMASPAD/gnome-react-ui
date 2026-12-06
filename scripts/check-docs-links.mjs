#!/usr/bin/env node
/**
 * Checks the documentation content (content/docs/**):
 *   - frontmatter: title and description present, description 50-160 chars, titles and descriptions unique,
 *     only keys accepted by Fumadocs' pageSchema (title, description, icon, full)
 *   - no level-1 heading in the body (the page title is rendered from frontmatter) and no skipped heading levels
 *   - internal links ([text](/path), href="/path") resolve to a docs page, an app route or a file in public/,
 *     and #anchors match a heading of the target page
 *   - JSX components used in MDX are registered in mdx-components.tsx or provided by Fumadocs
 *   - meta.json files are valid and reference existing pages/folders; every page is listed
 *
 * Usage: node scripts/check-docs-links.mjs        (exit 1 when there are errors)
 * No dependencies beyond Node.js.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'content/docs');
const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${path.relative(ROOT, file)}: ${msg}`);
const warn = (file, msg) => warnings.push(`${path.relative(ROOT, file)}: ${msg}`);

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

// ── pages ────────────────────────────────────────────────────────────────────
const mdxFiles = walk(DOCS).filter((f) => f.endsWith('.mdx'));
const urlOf = (file) => {
  const rel = path.relative(DOCS, file).replace(/\\/g, '/').replace(/\.mdx$/, '');
  const parts = rel.split('/');
  if (parts[parts.length - 1] === 'index') parts.pop();
  return '/docs' + (parts.length ? '/' + parts.join('/') : '');
};
const slugify = (text) =>
  text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');

function stripCode(src) {
  let inFence = false;
  return src
    .split('\n')
    .map((line) => {
      if (/^\s*```/.test(line)) { inFence = !inFence; return ''; }
      return inFence ? '' : line.replace(/`[^`]*`/g, '``');
    })
    .join('\n');
}
function parse(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
  const fm = {};
  if (!m) err(file, 'missing frontmatter');
  else {
    for (const line of m[1].split('\n')) {
      const kv = line.match(/^(\w+):\s*(.*)$/);
      if (!kv) continue;
      let v = kv[2].trim();
      if (v.startsWith('"')) { try { v = JSON.parse(v); } catch { err(file, `invalid quoted value for ${kv[1]}`); } }
      fm[kv[1]] = v;
    }
  }
  const body = m ? raw.slice(m[0].length) : raw;
  return { fm, body, code: stripCode(body) };
}

const pages = new Map();
for (const file of mdxFiles) {
  const p = parse(file);
  const headings = [];
  const seen = new Map();
  let prevLevel = 1; // the page title (frontmatter) is the h1
  for (const h of p.code.matchAll(/^(#{1,6})\s+(.+?)\s*#*\s*$/gm)) {
    let slug = slugify(h[2].replace(/[*_`]/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'));
    const n = seen.get(slug) ?? 0;
    seen.set(slug, n + 1);
    headings.push(n ? `${slug}-${n}` : slug);
    if (h[1] === '#') err(file, `level-1 heading in body ("${h[2]}"): the title comes from frontmatter`);
    if (h[1].length > prevLevel + 1 && prevLevel > 0) err(file, `heading level jumps from h${prevLevel} to h${h[1].length} ("${h[2]}")`);
    prevLevel = h[1].length;
  }
  pages.set(urlOf(file), { file, headings, ...p });
}

// ── frontmatter ──────────────────────────────────────────────────────────────
const titles = new Map();
const descriptions = new Map();
for (const [url, page] of pages) {
  const { fm, file } = page;
  if (!fm.title) err(file, 'missing title');
  if (!fm.description) err(file, 'missing description');
  else if (fm.description.length < 50 || fm.description.length > 160) err(file, `description is ${fm.description.length} chars (expected 50-160)`);
  for (const key of Object.keys(fm)) if (!['title', 'description', 'icon', 'full'].includes(key)) err(file, `unexpected frontmatter key "${key}"`);
  if (fm.title) { if (titles.has(fm.title)) err(file, `duplicate title "${fm.title}" (also ${path.relative(ROOT, titles.get(fm.title))})`); titles.set(fm.title, file); }
  if (fm.description) { if (descriptions.has(fm.description)) err(file, 'duplicate description'); descriptions.set(fm.description, file); }
}

// ── known routes ─────────────────────────────────────────────────────────────
const appRoutes = new Set(['/']);
const appDir = path.join(ROOT, 'app');
if (fs.existsSync(appDir)) {
  for (const f of walk(appDir)) {
    const rel = path.relative(appDir, f).replace(/\\/g, '/');
    const m = rel.match(/^(.*?)\/?(page\.(t|j)sx?|route\.(t|j)sx?)$/);
    if (!m) continue;
    const segs = m[1].split('/').filter((s) => s && !/^\(.*\)$/.test(s));
    if (segs.some((s) => s.startsWith('['))) continue;
    appRoutes.add('/' + segs.join('/'));
  }
}
const publicFiles = new Set(
  fs.existsSync(path.join(ROOT, 'public')) ? walk(path.join(ROOT, 'public')).map((f) => '/' + path.relative(path.join(ROOT, 'public'), f).replace(/\\/g, '/')) : [],
);

function resolveInternal(file, href) {
  const [pathAndQuery, hash = ''] = href.split('#');
  let p = pathAndQuery.split('?')[0].replace(/\/+$/, '') || '/';
  if (p.endsWith('.mdx') && p.startsWith('/docs')) {
    p = p.replace(/\.mdx$/, '');
    if (p === '/docs/index') p = '/docs';
  }
  if (pages.has(p)) {
    if (hash && !pages.get(p).headings.includes(hash)) err(file, `anchor #${hash} not found on ${p}`);
    return;
  }
  if (appRoutes.has(p) || publicFiles.has(p)) return;
  err(file, `broken internal link: ${href}`);
}

for (const [url, page] of pages) {
  const { file, code } = page;
  for (const m of code.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) check(file, m[1], url);
  for (const m of code.matchAll(/\bhref="([^"]+)"/g)) check(file, m[1], url);
}
function check(file, href, pageUrl) {
  if (/^(https?:|mailto:|tel:)/.test(href)) return;
  if (href.startsWith('#')) {
    const h = href.slice(1);
    if (!pages.get(pageUrl).headings.includes(h)) err(file, `anchor ${href} not found in this page`);
    return;
  }
  if (href.startsWith('/')) return resolveInternal(file, href);
  err(file, `relative link not allowed (use an absolute /docs/... path): ${href}`);
}

// ── JSX components ───────────────────────────────────────────────────────────
const mc = fs.readFileSync(path.join(ROOT, 'mdx-components.tsx'), 'utf8');
const registered = new Set(['Card', 'Cards', 'Callout', 'CalloutContainer', 'CalloutTitle', 'CalloutDescription', 'CodeBlockTab', 'CodeBlockTabs', 'CodeBlockTabsList', 'CodeBlockTabsTrigger']);
for (const m of mc.matchAll(/^\s{4}([A-Z]\w*):\s/gm)) registered.add(m[1]);
for (const [, page] of pages) {
  for (const m of page.code.matchAll(/<([A-Z][A-Za-z0-9]*)(?:\.[A-Za-z0-9]+)?[\s/>]/g)) {
    if (!registered.has(m[1])) err(page.file, `component <${m[1]}> is not registered in mdx-components.tsx`);
  }
  if (/^\s*import\s/m.test(page.code)) warn(page.file, 'MDX import statement in body (not needed: components are registered globally)');
}

// ── meta.json ────────────────────────────────────────────────────────────────
const listed = new Set();
for (const metaFile of walk(DOCS).filter((f) => f.endsWith('meta.json'))) {
  let meta;
  try { meta = JSON.parse(fs.readFileSync(metaFile, 'utf8')); } catch (e) { err(metaFile, `invalid JSON: ${e.message}`); continue; }
  const dir = path.dirname(metaFile);
  for (const entry of meta.pages ?? []) {
    if (/^---.*---$/.test(entry) || entry === '...' || entry.startsWith('!') ) continue;
    const asFile = path.join(dir, entry + '.mdx');
    const asDir = path.join(dir, entry);
    if (fs.existsSync(asFile)) listed.add(asFile);
    else if (fs.existsSync(asDir) && fs.statSync(asDir).isDirectory()) listed.add(asDir);
    else err(metaFile, `"${entry}" does not match a page or folder`);
  }
}
for (const file of mdxFiles) {
  const dir = path.dirname(file);
  const metaPath = path.join(dir, 'meta.json');
  if (!fs.existsSync(metaPath)) { warn(file, 'folder has no meta.json'); continue; }
  const entries = (JSON.parse(fs.readFileSync(metaPath, 'utf8')).pages ?? []);
  if (!entries.includes('...') && !entries.includes(path.basename(file, '.mdx'))) err(file, 'page is not listed in its meta.json');
}

// ── report ───────────────────────────────────────────────────────────────────
for (const w of warnings) console.warn('warn  ' + w);
for (const e of errors) console.error('error ' + e);
console.log(`docs check: ${pages.size} pages, ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
