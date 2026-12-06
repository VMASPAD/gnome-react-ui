import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ThemePlayground } from '@/components/site/theme-playground';
import { RevealObserver } from '@/components/site/reveal-observer';
import { JsonLd } from '@/components/site/json-ld';
import { THEME_PRESETS } from '@/components/site/theme-presets';
import { SITE_NAME, absoluteUrl } from '@/lib/site-config';

const TITLE = 'Theme playground';
const DESCRIPTION = `Try ${THEME_PRESETS.length} gnome-ui theme presets live. Switch the data-theme attribute, inspect semantic tokens in light and dark mode, and copy ready-made style snippets.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/themes' },
  openGraph: { type: 'website', url: '/themes', title: `${TITLE} · ${SITE_NAME}`, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', title: `${TITLE} · ${SITE_NAME}`, description: DESCRIPTION },
};

export default function ThemesPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': absoluteUrl('/themes'),
        url: absoluteUrl('/themes'),
        name: `${TITLE} · ${SITE_NAME}`,
        description: DESCRIPTION,
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', url: absoluteUrl('/'), name: SITE_NAME },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: TITLE, item: absoluteUrl('/themes') },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-28 md:px-8 md:pt-32">
      <RevealObserver />
      <JsonLd data={ld} id="ld-themes" />
      <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="gl-hero-in space-y-3" style={{ '--i': 0 } as React.CSSProperties}>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground outline-none transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Back to home
          </Link>
          <h1 className="text-4xl font-medium tracking-[-0.02em] text-foreground md:text-5xl">Theme playground</h1>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
            Choose a preset and inspect how gnome-ui tokens behave across light and dark mode with real UI examples.
          </p>
        </div>
        <Link href="/docs/theming-and-tokens" className="gl-btn gl-btn-outline gl-hero-in" style={{ '--i': 2 } as React.CSSProperties}>
          Theming docs
        </Link>
      </header>
      <ThemePlayground />
    </div>
  );
}
