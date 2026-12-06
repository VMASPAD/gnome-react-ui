import type { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/site/hero';
import { ComponentDock } from '@/components/site/component-dock';
import { ScrollStory } from '@/components/site/scroll-story';
import { Bento } from '@/components/site/bento';
import { Frameworks } from '@/components/site/frameworks';
import { AiAgents } from '@/components/site/ai-agents';
import { InstallTabs } from '@/components/site/install-tabs';
import { Faq } from '@/components/site/faq';
import { Reveal } from '@/components/site/reveal';
import { RevealObserver } from '@/components/site/reveal-observer';
import { JsonLd } from '@/components/site/json-ld';
import { THEME_PRESETS } from '@/components/site/theme-presets';
import {
  GNOME_UI_VERSION,
  NPM_URL,
  REPO_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  getComponentCount,
  getComponentNames,
} from '@/lib/site-config';

const TITLE = 'gnome-ui: GNOME-style React components built on Base UI';
const DESCRIPTION = `Open-source React components with GNOME and Ubuntu Orange tokens, built on Base UI. Live docs, ${THEME_PRESETS.length} themes, dark mode and AI-friendly llms.txt.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', title: TITLE, description: DESCRIPTION, siteName: SITE_NAME },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function HomePage() {
  const names = getComponentNames();
  const componentCount = names.length || getComponentCount();
  const available = new Set(names);

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: absoluteUrl('/'),
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: absoluteUrl('/'),
        logo: { '@type': 'ImageObject', url: absoluteUrl('/icon.svg') },
        sameAs: [REPO_URL, NPM_URL],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#software`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        url: absoluteUrl('/'),
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any',
        softwareVersion: GNOME_UI_VERSION,
        license: 'https://opensource.org/licenses/MIT',
        downloadUrl: NPM_URL,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${SITE_URL}/#source`,
        name: `${SITE_NAME} source code`,
        codeRepository: REPO_URL,
        programmingLanguage: 'TypeScript',
        license: 'https://opensource.org/licenses/MIT',
        runtimePlatform: 'React',
      },
    ],
  };

  return (
    <>
      <RevealObserver />
      <JsonLd data={graph} id="ld-home" />

      <Hero componentCount={componentCount} themeCount={THEME_PRESETS.length} version={GNOME_UI_VERSION} />
      <ComponentDock available={available} total={componentCount} />

      <section aria-labelledby="story-title" className="relative">
        <Reveal className="mx-auto max-w-2xl px-5 pt-24 text-center sm:pt-32">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Live components</p>
          <h2 id="story-title" className="mt-4 text-balance text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
            Scroll to explore the components
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Everything in this window is the real library: focus it, type in it, open the dialog.
          </p>
        </Reveal>
        <ScrollStory />
      </section>

      <Bento />
      <Frameworks />
      <AiAgents siteUrl={SITE_URL} repoUrl={REPO_URL} />

      <section aria-labelledby="install-title" className="gnome-scene gl-scene-gradient relative isolate overflow-hidden">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:py-32">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--muted-foreground)]">Install</p>
            <h2 id="install-title" className="mt-4 text-balance text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
              Install it. Ship it.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-[color:var(--muted-foreground)] sm:text-lg">
              Free and open source under the MIT license. Pick your package manager and import components one by one.
            </p>
          </Reveal>
          <Reveal className="mt-12" delay={120} variant="scale">
            <InstallTabs npmUrl={NPM_URL} repoUrl={REPO_URL} />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="mx-auto max-w-3xl px-5 py-24 sm:py-32">
        <Reveal className="text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">FAQ</p>
          <h2 id="faq-title" className="mt-4 text-balance text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
            Questions and answers
          </h2>
        </Reveal>
        <Reveal className="mt-12" delay={100}>
          <Faq />
        </Reveal>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Need more detail? Read the{' '}
          <Link href="/docs" className="gl-link-underline text-foreground">
            documentation
          </Link>
          .
        </p>
      </section>
    </>
  );
}
