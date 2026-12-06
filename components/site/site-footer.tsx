import Link from 'next/link';
import { LogoMark } from '@/components/site/logo';
import { NPM_URL, REPO_URL, GNOME_UI_VERSION } from '@/lib/site-config';

const COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: 'Library',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Components', href: '/docs/components/Button' },
      { label: 'Theming and tokens', href: '/docs/theming-and-tokens' },
      { label: 'Technical guide', href: '/docs/technical-guide' },
      { label: 'Theme playground', href: '/themes' },
    ],
  },
  {
    title: 'Frameworks',
    links: [
      { label: 'Overview', href: '/docs/frameworks' },
      { label: 'React and Next.js', href: '/docs/frameworks/react' },
      { label: 'Remix', href: '/docs/frameworks/remix' },
      { label: 'Vue', href: '/docs/frameworks/vue' },
      { label: 'Svelte', href: '/docs/frameworks/svelte' },
      { label: 'Angular', href: '/docs/frameworks/angular' },
      { label: 'Flutter', href: '/docs/frameworks/flutter' },
    ],
  },
  {
    title: 'For AI agents',
    links: [
      { label: 'AI agents guide', href: '/docs/ai' },
      { label: 'llms.txt', href: '/llms.txt' },
      { label: 'llms-full.txt', href: '/llms-full.txt' },
      { label: 'registry.json', href: '/registry.json' },
      { label: 'gnome-ui.css', href: '/gnome-ui.css' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', href: REPO_URL, external: true },
      { label: 'npm package', href: NPM_URL, external: true },
      { label: 'Report an issue', href: `${REPO_URL}/issues`, external: true },
      { label: 'MIT License', href: `${REPO_URL}/blob/main/LICENSE`, external: true },
    ],
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="gl-footer border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2.8fr]">
          <div className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" aria-label="gnome-ui home">
              <LogoMark size={32} />
              <span className="text-lg font-bold tracking-tight text-foreground">gnome-ui</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Open-source React components with GNOME-style design tokens, built on Base UI.
            </p>
            <p className="mt-4 font-mono text-xs text-muted-foreground">v{GNOME_UI_VERSION} · MIT</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {col.title}
                </h2>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.label}`}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gl-footer-link"
                        >
                          {link.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={link.href} className="gl-footer-link">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} gnome-ui contributors. Released under the MIT License.</p>
          <p>Independent project. Not affiliated with the GNOME Project or Canonical.</p>
        </div>
      </div>
    </footer>
  );
}
