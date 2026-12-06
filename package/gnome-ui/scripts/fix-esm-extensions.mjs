#!/usr/bin/env node
/**
 * Post-build step: `tsc` (moduleResolution "Bundler") leaves relative specifiers without a file
 * extension (`from '../../lib/cn'`). That works in bundlers but fails in native Node ESM
 * (ERR_MODULE_NOT_FOUND), e.g. when a framework externalizes the package during SSR.
 *
 * This script rewrites every relative specifier in `dist/**\/*.js` and `dist/**\/*.d.ts` to an
 * explicit file (`./Badge.js`, `./badge/index.js`). It is idempotent.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
if (!fs.existsSync(DIST)) {
  console.error('dist/ not found. Run the build first.');
  process.exit(1);
}

const SPECIFIER =
  /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+|\bexport\s+\*\s+from\s*)(['"])(\.{1,2}(?:\/[^'"]*)?)\2/g;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(js|d\.ts)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function resolveSpecifier(fromFile, spec) {
  const isDts = fromFile.endsWith('.d.ts');
  const ext = isDts ? '.d.ts' : '.js';
  const jsExt = '.js';
  const base = path.resolve(path.dirname(fromFile), spec);
  if (/\.(js|mjs|cjs|json)$/.test(spec)) return spec;
  if (fs.existsSync(base + ext)) return `${spec}${jsExt}`;
  if (fs.existsSync(path.join(base, `index${ext}`))) {
    return `${spec.replace(/\/$/, '')}/index${jsExt}`;
  }
  return null;
}

let changed = 0;
const unresolved = [];
for (const file of walk(DIST)) {
  const source = fs.readFileSync(file, 'utf8');
  const next = source.replace(SPECIFIER, (match, prefix, quote, spec) => {
    const resolved = resolveSpecifier(file, spec);
    if (resolved === null) {
      unresolved.push(`${path.relative(DIST, file)}: ${spec}`);
      return match;
    }
    return `${prefix}${quote}${resolved}${quote}`;
  });
  if (next !== source) {
    fs.writeFileSync(file, next);
    changed++;
  }
}

if (unresolved.length > 0) {
  console.error(`Could not resolve ${unresolved.length} relative import(s):\n${unresolved.join('\n')}`);
  process.exit(1);
}
console.log(`fix-esm-extensions: rewrote ${changed} file(s).`);
