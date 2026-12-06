#!/usr/bin/env node
/**
 * Generates `package/gnome-ui/src/{components,lib}` from `data/components` and `data/lib`.
 *
 *   data/            -> source of truth (edit here)
 *   package/gnome-ui -> derived (`src/components` and `src/lib` are overwritten by this script)
 *
 * - Test files (*.test.*, *.spec.*), test helpers and demos are never copied.
 * - `@/data/components/...` and `@/data/lib/...` imports (if any) are rewritten to relative ones.
 * - Idempotent: unchanged files are not touched; files that no longer exist in `data/` are removed.
 * - `package/gnome-ui/package.json#exports` is regenerated: one entry per component folder that has an
 *   `index.ts(x)` (`gnome-ui/button`, `gnome-ui/card`, ...), plus the root, `./lib/*` and `./package.json`.
 * - The root `LICENSE` is copied next to the package.
 * - `src/index.ts` is hand-written (`export * from './components'`) and is created if missing.
 *
 * Usage:
 *   node scripts/sync-package.mjs          # sync
 *   node scripts/sync-package.mjs --check  # exit 1 when package/gnome-ui/src is out of date
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

const TARGETS = [
  { from: path.join(ROOT, 'data/components'), to: path.join(ROOT, 'package/gnome-ui/src/components') },
  { from: path.join(ROOT, 'data/lib'), to: path.join(ROOT, 'package/gnome-ui/src/lib') },
];
const PACKAGE_SRC = path.join(ROOT, 'package/gnome-ui/src');

const EXCLUDED_FILE = /\.(test|spec)\.[cm]?[tj]sx?$/;
const EXCLUDED_NAMES = new Set(['testUtils.ts', '.DS_Store']);
const EXCLUDED_DIRS = new Set(['__tests__', 'demos', 'node_modules']);

function walk(dir, base = dir, out = [], includeAll = false) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (includeAll || !EXCLUDED_DIRS.has(entry.name)) walk(full, base, out, includeAll);
    } else if (includeAll || (!EXCLUDED_FILE.test(entry.name) && !EXCLUDED_NAMES.has(entry.name))) {
      out.push(path.relative(base, full));
    }
  }
  return out;
}

/** Rewrites `@/data/components/x` and `@/data/lib/x` to a path relative to the destination file. */
function rewriteImports(source, destFile) {
  const fromDir = path.dirname(destFile);
  const toRel = (target) => {
    let rel = path.relative(fromDir, path.join(PACKAGE_SRC, target)).split(path.sep).join('/');
    if (!rel.startsWith('.')) rel = `./${rel}`;
    return rel;
  };
  return source
    .replace(/(['"])@\/data\/components(\/[^'"]*)?\1/g, (_, q, rest = '') => `${q}${toRel(`components${rest}`)}${q}`)
    .replace(/(['"])@\/data\/lib(\/[^'"]*)?\1/g, (_, q, rest = '') => `${q}${toRel(`lib${rest}`)}${q}`);
}

let written = 0;
let removed = 0;
let drift = 0;

for (const { from, to } of TARGETS) {
  const sourceFiles = walk(from);
  const wanted = new Set(sourceFiles);

  for (const rel of sourceFiles) {
    const dest = path.join(to, rel);
    const next = rewriteImports(fs.readFileSync(path.join(from, rel), 'utf8'), dest);
    const prev = fs.existsSync(dest) ? fs.readFileSync(dest, 'utf8') : null;
    if (prev === next) continue;
    drift++;
    if (CHECK) {
      console.error(`out of date: ${path.relative(ROOT, dest)}`);
      continue;
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, next);
    written++;
  }

  if (fs.existsSync(to)) {
    // includeAll: also detect stale tests/helpers that must not live in the package.
    for (const rel of walk(to, to, [], true)) {
      if (wanted.has(rel)) continue;
      drift++;
      const stale = path.join(to, rel);
      if (CHECK) {
        console.error(`stale: ${path.relative(ROOT, stale)}`);
        continue;
      }
      fs.rmSync(stale);
      removed++;
    }
    if (!CHECK) removeEmptyDirs(to);
  }
}

function removeEmptyDirs(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) removeEmptyDirs(path.join(dir, entry.name));
  }
  if (dir !== PACKAGE_SRC && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}

const indexFile = path.join(PACKAGE_SRC, 'index.ts');
if (!fs.existsSync(indexFile)) {
  drift++;
  if (CHECK) console.error('missing: package/gnome-ui/src/index.ts');
  else {
    fs.mkdirSync(PACKAGE_SRC, { recursive: true });
    fs.writeFileSync(indexFile, "export * from './components';\n");
    written++;
  }
}

// ── package.json#exports + LICENSE ──────────────────────────────────────────────

const pkgFile = path.join(ROOT, 'package/gnome-ui/package.json');
const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'));
const entry = (rel) => ({
  types: `./dist/${rel}.d.ts`,
  import: `./dist/${rel}.js`,
  default: `./dist/${rel}.js`,
});
const exportsMap = { '.': entry('index') };
const componentDirs = fs
  .readdirSync(TARGETS[0].to, { withFileTypes: true })
  .filter(
    (d) =>
      d.isDirectory() &&
      ['index.ts', 'index.tsx'].some((f) => fs.existsSync(path.join(TARGETS[0].to, d.name, f))),
  )
  .map((d) => d.name)
  .sort();
for (const name of componentDirs) exportsMap[`./${name}`] = entry(`components/${name}/index`);
exportsMap['./lib/*'] = {
  types: './dist/lib/*.d.ts',
  import: './dist/lib/*.js',
  default: './dist/lib/*.js',
};
exportsMap['./package.json'] = './package.json';

if (JSON.stringify(pkg.exports) !== JSON.stringify(exportsMap)) {
  drift++;
  if (CHECK) console.error('out of date: package/gnome-ui/package.json#exports');
  else {
    pkg.exports = exportsMap;
    fs.writeFileSync(pkgFile, `${JSON.stringify(pkg, null, 2)}\n`);
    written++;
  }
}

const licenseSrc = path.join(ROOT, 'LICENSE');
const licenseDest = path.join(ROOT, 'package/gnome-ui/LICENSE');
if (fs.existsSync(licenseSrc)) {
  const license = fs.readFileSync(licenseSrc, 'utf8');
  if (!fs.existsSync(licenseDest) || fs.readFileSync(licenseDest, 'utf8') !== license) {
    drift++;
    if (CHECK) console.error('out of date: package/gnome-ui/LICENSE');
    else {
      fs.writeFileSync(licenseDest, license);
      written++;
    }
  }
}

if (CHECK) {
  if (drift > 0) {
    console.error(`\n${drift} file(s) out of sync. Run: npm run sync:package`);
    process.exit(1);
  }
  console.log('package/gnome-ui/src is in sync with data/.');
} else {
  console.log(`sync-package: ${written} written, ${removed} removed, ${TARGETS.length} trees checked.`);
}
