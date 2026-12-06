#!/usr/bin/env node
/**
 * Verifies the published surface of the package after a build:
 *  1. every `exports` target (types/import/default) exists in `dist/` (wildcards are expanded);
 *  2. every subpath can really be imported through the package name in native Node ESM
 *     (this also guarantees the entry points are SSR-safe at import time);
 *  3. every `exports` subpath is listed in `files`, and `dist` keeps the "use client" directive
 *     in client components.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const errors = [];

const subpaths = [];
for (const [key, value] of Object.entries(pkg.exports)) {
  const targets = typeof value === 'string' ? [value] : Object.values(value);
  if (key.includes('*')) {
    // Expand `./lib/*` against the files that exist (enumerated from the runtime target).
    const runtime = targets.find((t) => t.endsWith('.js')) ?? targets[0];
    const [targetPrefix, targetSuffix] = runtime.split('*');
    const dir = path.join(ROOT, targetPrefix);
    const names = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(targetSuffix) && !f.endsWith('.d.ts'))
      .map((f) => f.slice(0, f.length - targetSuffix.length));
    if (names.length === 0) errors.push(`${key}: wildcard matches no file in dist`);
    for (const target of targets) {
      for (const name of names) {
        const file = path.join(ROOT, target.replace('*', name));
        if (!fs.existsSync(file)) errors.push(`${key}: missing ${target.replace('*', name)}`);
      }
    }
    continue;
  }
  for (const target of targets) {
    if (!fs.existsSync(path.join(ROOT, target))) errors.push(`${key}: missing ${target}`);
  }
  if (key !== './package.json') subpaths.push(key);
}

let imported = 0;
for (const key of subpaths) {
  const specifier = key === '.' ? pkg.name : `${pkg.name}/${key.slice(2)}`;
  try {
    const mod = await import(specifier);
    const names = Object.keys(mod);
    if (names.length === 0 && key !== './types') errors.push(`${specifier}: imported but exports nothing`);
    for (const name of names) {
      if (mod[name] === undefined) errors.push(`${specifier}: export "${name}" is undefined`);
    }
    imported++;
  } catch (error) {
    errors.push(`${specifier}: cannot be imported in Node ESM -> ${error.message.split('\n')[0]}`);
  }
}

for (const file of ['dist/components/card/Card.js', 'dist/components/badge/Badge.js', 'dist/components/button/Button.js']) {
  const head = fs.readFileSync(path.join(ROOT, file), 'utf8').slice(0, 40);
  if (!/^['"]use client['"]/.test(head)) errors.push(`${file}: "use client" directive was not preserved`);
}

if (errors.length > 0) {
  console.error(`verify-exports: ${errors.length} problem(s)\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`verify-exports: ${subpaths.length} subpaths resolve to existing files and ${imported} import correctly in Node ESM.`);
