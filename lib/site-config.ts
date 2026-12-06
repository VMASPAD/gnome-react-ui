import fs from 'node:fs';
import path from 'node:path';

/**
 * Single source of truth for site-wide facts (URL, version, counts).
 * Server-only: reads the repository at build / request time so nothing is hardcoded.
 */

const DEFAULT_SITE_URL = 'https://gnome-react-ui.vercel.app';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
export const SITE_NAME = 'gnome-ui';
export const SITE_TAGLINE = 'GNOME-style React components';
export const SITE_DESCRIPTION =
  'Open-source React components with GNOME and Ubuntu Orange design tokens, built on Base UI. Live docs, light and dark themes, and llms.txt for AI agents.';

export const GITHUB_USER = 'VMASPAD';
export const GITHUB_REPO = 'gnome-react-ui';
export const REPO_URL = `https://github.com/${GITHUB_USER}/${GITHUB_REPO}`;
export const NPM_PACKAGE = 'gnome-ui';
export const NPM_URL = `https://www.npmjs.com/package/${NPM_PACKAGE}`;

/** Used only when `package/gnome-ui/package.json` cannot be read (e.g. stripped deploy). */
const FALLBACK_VERSION = '1.9.7';

function readJson<T>(relative: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), relative), 'utf8')) as T;
  } catch {
    return null;
  }
}

/** The ONE published version string shown anywhere on the site. */
export const GNOME_UI_VERSION: string =
  readJson<{ version?: string }>('package/gnome-ui/package.json')?.version ?? FALLBACK_VERSION;

const COMPONENT_DOCS_DIR = path.join(process.cwd(), 'content', 'docs', 'components');

/** Names of documented components, read from `content/docs/components/*.mdx`. */
export function getComponentNames(): string[] {
  try {
    return fs
      .readdirSync(COMPONENT_DOCS_DIR)
      .filter((file) => file.endsWith('.mdx') && file !== 'index.mdx')
      .map((file) => file.replace(/\.mdx$/, ''))
      .sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}

export function getComponentCount(): number {
  return getComponentNames().length;
}

/** True when a component docs page with this exact name exists. */
export function hasComponentDoc(name: string): boolean {
  return getComponentNames().includes(name);
}

export function absoluteUrl(pathname = '/'): string {
  return `${SITE_URL}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

/** ISO date of the last modification of a content file (falls back to now). */
export function contentLastModified(relativeToContentDocs: string): Date {
  try {
    return fs.statSync(path.join(process.cwd(), 'content', 'docs', relativeToContentDocs)).mtime;
  } catch {
    return new Date();
  }
}
