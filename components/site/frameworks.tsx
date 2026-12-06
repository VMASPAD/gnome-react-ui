import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/site/reveal';

type Level = 'native' | 'reference' | 'theme';

const LEVELS: Record<Level, { label: string; dot: string; text: string }> = {
  native: { label: 'Native', dot: 'bg-success', text: 'Runs as-is: gnome-ui is a React library.' },
  reference: {
    label: 'Reference implementation',
    dot: 'bg-warning',
    text: 'Design tokens and plain CSS to port the look. Components are not shipped for this framework.',
  },
  theme: { label: 'Dart theme', dot: 'bg-chart-3', text: 'A ThemeData file with the same palette. No widgets.' },
};

const FRAMEWORKS: { name: string; level: Level; href: string; logo?: string; blurb: string }[] = [
  { name: 'React', level: 'native', href: '/docs/frameworks/react', logo: '/react.svg', blurb: 'Import components from gnome-ui and ship.' },
  { name: 'Next.js', level: 'native', href: '/docs/frameworks', blurb: 'App Router friendly. This site is built with it.' },
  { name: 'Remix', level: 'native', href: '/docs/frameworks/remix', logo: '/remix.svg', blurb: 'Client components work with React Router based Remix.' },
  { name: 'Vue', level: 'reference', href: '/docs/frameworks/vue', logo: '/vue.svg', blurb: 'Tokens and CSS to recreate the style.' },
  { name: 'Svelte', level: 'reference', href: '/docs/frameworks/svelte', logo: '/svelte.svg', blurb: 'Tokens and CSS to recreate the style.' },
  { name: 'Angular', level: 'reference', href: '/docs/frameworks/angular', logo: '/angular.svg', blurb: 'Tokens and CSS to recreate the style.' },
  { name: 'Flutter', level: 'theme', href: '/docs/frameworks/flutter', logo: '/flutter.svg', blurb: 'GNOME palette as a Flutter ThemeData.' },
];

export function Frameworks() {
  return (
    <section id="frameworks" aria-labelledby="frameworks-title" className="scroll-mt-24 border-y border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Frameworks</p>
          <h2 id="frameworks-title" className="mt-4 text-balance text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
            Honest support levels
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Components are React, because Base UI is React. For other stacks we publish the design language so you can
            match it. Here is exactly what each one gets.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FRAMEWORKS.map((fw, i) => {
            const level = LEVELS[fw.level];
            return (
              <Reveal as="li" key={fw.name} delay={(i % 4) * 70} className="gl-fw-card">
                <Link
                  href={fw.href}
                  className="group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-5 outline-none transition-[transform,border-color,box-shadow] duration-200 ease-[var(--ease-gnome)] hover:-translate-y-1 hover:border-[var(--hairline-strong)] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <div className="flex items-center justify-between">
                    {fw.logo ? (
                      <Image src={fw.logo} alt={`${fw.name} logo`} width={36} height={36} className="size-9" />
                    ) : (
                      <span
                        className="flex size-9 items-center justify-center rounded-full bg-foreground text-sm font-bold text-background"
                        role="img"
                        aria-label="Next.js logo"
                      >
                        N
                      </span>
                    )}
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-200 ease-[var(--ease-gnome)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{fw.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{fw.blurb}</p>
                  </div>
                  <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground">
                    <span className={`size-2 rounded-full ${level.dot}`} aria-hidden />
                    {level.label}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>

        <Reveal as="dl" className="mx-auto mt-10 grid max-w-4xl gap-4 text-sm sm:grid-cols-3">
          {(Object.keys(LEVELS) as Level[]).map((k) => (
            <div key={k} className="rounded-2xl border border-border bg-background/60 p-4">
              <dt className="flex items-center gap-2 font-medium text-foreground">
                <span className={`size-2 rounded-full ${LEVELS[k].dot}`} aria-hidden />
                {LEVELS[k].label}
              </dt>
              <dd className="mt-1.5 leading-relaxed text-muted-foreground">{LEVELS[k].text}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
