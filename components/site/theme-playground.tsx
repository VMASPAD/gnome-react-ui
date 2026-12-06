'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Copy, Palette, Sparkles, SwatchBook, Wand2 } from 'lucide-react';
import { Accordion } from '@/data/components/accordion';
import { THEME_PRESETS, type ThemeId } from '@/components/site/theme-presets';
import { DOC_STYLE_SNIPPETS } from '@/components/site/theme-snippets';
import { CopyButton } from '@/components/site/copy-button';
import { cn } from '@/lib/cn';

const STORAGE_KEY = 'gnome-ui-theme';

function applyTheme(theme: ThemeId) {
  if (theme === 'default') {
    document.documentElement.removeAttribute('data-theme');
    return;
  }
  document.documentElement.setAttribute('data-theme', theme);
}

function resolveThemeId(value: string | null): ThemeId {
  if (!value) return 'default';
  return THEME_PRESETS.some((theme) => theme.id === value) ? (value as ThemeId) : 'default';
}

const RAMP = [
  { token: 'primary', cls: 'bg-primary' },
  { token: 'accent', cls: 'bg-accent' },
  { token: 'muted', cls: 'bg-muted' },
  { token: 'card', cls: 'bg-card' },
] as const;

const card = 'rounded-3xl border border-border bg-card p-6';
const h2 = 'mb-2 flex items-center gap-2 text-lg font-semibold text-foreground';

export function ThemePlayground() {
  const [currentTheme, setCurrentTheme] = useState<ThemeId>('default');

  useEffect(() => {
    const htmlTheme = resolveThemeId(document.documentElement.getAttribute('data-theme'));
    const storedTheme = resolveThemeId(localStorage.getItem(STORAGE_KEY));
    const initial = htmlTheme !== 'default' ? htmlTheme : storedTheme;
    setCurrentTheme(initial);
    applyTheme(initial);
  }, []);

  const activeTheme = useMemo(() => THEME_PRESETS.find((t) => t.id === currentTheme) ?? THEME_PRESETS[0], [currentTheme]);

  const updateTheme = (theme: ThemeId) => {
    setCurrentTheme(theme);
    applyTheme(theme);
    localStorage.setItem(STORAGE_KEY, theme);
  };

  return (
    <>
      <section aria-labelledby="presets-title">
        <h2 id="presets-title" className="sr-only">
          Theme presets
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {THEME_PRESETS.map((theme, i) => {
            const isActive = currentTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => updateTheme(theme.id)}
                data-reveal="up"
                style={{ '--reveal-delay': `${(i % 4) * 50}ms` } as React.CSSProperties}
                className={cn(
                  'gl-theme-card group rounded-2xl border bg-card p-4 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                  isActive ? 'border-primary' : 'border-border hover:border-[var(--hairline-strong)] hover:bg-muted/50',
                )}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="size-6 rounded-full border border-border" style={{ background: theme.swatch }} aria-hidden />
                  {isActive ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-xs font-semibold text-[color:var(--brand-text)]">
                      <Check className="size-3" aria-hidden />
                      Active
                    </span>
                  ) : null}
                </div>
                <p className="text-sm font-semibold text-foreground">{theme.label}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{theme.swatch}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="tokens-title" className="mt-10 grid gap-6 xl:grid-cols-3">
        <h2 id="tokens-title" className="sr-only">
          Live token previews
        </h2>
        <article data-reveal="up" className={card}>
          <h3 className={h2}>
            <Palette className="size-4 text-[color:var(--brand-text)]" aria-hidden />
            Active token preview
          </h3>
          <p className="mb-4 text-sm text-muted-foreground">
            The selected preset updates <code className="font-mono">--primary</code> and related semantic tokens globally.
          </p>
          <div className="rounded-2xl border border-border bg-background p-4">
            <div className="mb-3 h-2 rounded-full bg-muted">
              <div className="h-2 w-2/3 rounded-full bg-[var(--brand-solid)] transition-colors duration-300" />
            </div>
            <button type="button" className="gl-btn gl-btn-primary gl-btn-sm">
              Primary action
            </button>
            <p className="mt-3 text-sm text-foreground">
              Active preset: <span className="font-semibold">{activeTheme.label}</span>
            </p>
          </div>
        </article>

        <article data-reveal="up" style={{ '--reveal-delay': '80ms' } as React.CSSProperties} className={card}>
          <h3 className={h2}>
            <Sparkles className="size-4 text-[color:var(--brand-text)]" aria-hidden />
            Component examples
          </h3>
          <p className="mb-4 text-sm text-muted-foreground">Buttons, badges, cards and links powered only by semantic tokens.</p>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button type="button" className="gl-btn gl-btn-primary gl-btn-sm">Primary</button>
              <button type="button" className="gl-btn gl-btn-outline gl-btn-sm">Secondary</button>
              <button type="button" className="gl-btn gl-btn-sm bg-muted text-muted-foreground hover:bg-accent">Muted</button>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] font-medium">
              <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[color:var(--brand-text)]">primary</span>
              <span className="rounded-full border border-border bg-muted px-2 py-0.5 text-foreground">neutral</span>
              <span className="rounded-full border border-destructive/40 bg-destructive/10 px-2 py-0.5 text-foreground">destructive</span>
              <span className="rounded-full border border-success/40 bg-success/10 px-2 py-0.5 text-foreground">success</span>
            </div>
            <div className="rounded-2xl border border-border bg-background p-3">
              <p className="text-xs font-semibold text-foreground">Tokenized card</p>
              <p className="mt-1 text-xs text-muted-foreground">This surface inherits border, muted text and focus ring from global tokens.</p>
              <Link href="/docs/theming-and-tokens" className="gl-link-underline mt-2 inline-flex text-xs font-semibold text-[color:var(--brand-text)]">
                Read the theming docs
              </Link>
            </div>
          </div>
        </article>

        <article data-reveal="up" style={{ '--reveal-delay': '160ms' } as React.CSSProperties} className={card}>
          <h3 className={h2}>
            <SwatchBook className="size-4 text-[color:var(--brand-text)]" aria-hidden />
            Token ramp
          </h3>
          <p className="mb-4 text-sm text-muted-foreground">Quick visual pass of your active semantic colors.</p>
          <div className="space-y-3 text-xs">
            {RAMP.map(({ token, cls }) => (
              <div key={token}>
                <p className="mb-1 text-muted-foreground">{token}</p>
                <div className={cn('h-8 rounded-xl border border-border transition-colors duration-300', cls)} />
              </div>
            ))}
          </div>
        </article>
      </section>

      <section aria-labelledby="usage-title" className="mt-6 grid gap-6 lg:grid-cols-2">
        <h2 id="usage-title" className="sr-only">
          Usage
        </h2>
        <article data-reveal="up" className={card}>
          <h3 className="mb-2 text-lg font-semibold text-foreground">Quick apply snippet</h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Store and re-apply the chosen preset with <code className="font-mono">data-theme</code>.
          </p>
          <pre className="overflow-x-auto rounded-2xl border border-border bg-[oklch(0.18_0.02_330)] p-4 text-xs leading-relaxed text-white/90">
            <code>{`const selected = "${activeTheme.id}";
document.documentElement.setAttribute("data-theme", selected);
localStorage.setItem("gnome-ui-theme", selected);`}</code>
          </pre>
        </article>

        <article data-reveal="up" style={{ '--reveal-delay': '80ms' } as React.CSSProperties} className={card}>
          <h3 className={h2}>
            <Wand2 className="size-4 text-[color:var(--brand-text)]" aria-hidden />
            Theme usage examples
          </h3>
          <p className="mb-4 text-sm text-muted-foreground">Reference snippets for app shell, callouts and code surfaces.</p>
          <div className="space-y-3 font-mono text-xs">
            {[
              `<main className="bg-background text-foreground" />`,
              `<button className="bg-primary text-primary-foreground" />`,
              `<div className="border border-border bg-card" />`,
            ].map((line) => (
              <div key={line} className="overflow-x-auto rounded-xl border border-border bg-background p-3 text-muted-foreground">
                {line}
              </div>
            ))}
          </div>
        </article>
      </section>

      <section aria-labelledby="constants-title" data-reveal="up" className={cn(card, 'mt-6')}>
        <h2 id="constants-title" className="mb-2 text-lg font-semibold text-foreground">
          All components style constants
        </h2>
        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
          Copy-ready snippets, focused on tokenized colors and key interaction and animation classes.
        </p>

        <Accordion.Root multiple defaultValue={[DOC_STYLE_SNIPPETS[0].id]} className="w-full overflow-hidden rounded-2xl border border-border">
          {DOC_STYLE_SNIPPETS.map((snippet) => (
            <Accordion.Item key={snippet.id} value={snippet.id} className="border-b border-border last:border-b-0">
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center gap-3 bg-background px-4 py-3 text-left outline-none transition-colors duration-200 ease-[var(--ease-gnome)] hover:bg-muted/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
                  <span>
                    <span className="block text-sm font-medium text-foreground">{snippet.title}</span>
                    <span className="block text-xs text-muted-foreground">{snippet.description}</span>
                  </span>
                  <ChevronDown className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-gnome)] group-data-[panel-open]:rotate-180" aria-hidden />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-300 ease-[var(--ease-gnome)] data-[ending-style]:h-0 data-[starting-style]:h-0">
                <div className="border-t border-border/60 bg-muted/20 p-3">
                  <pre className="overflow-x-auto rounded-xl border border-border bg-background px-3 py-2 font-mono text-[12px] leading-relaxed text-muted-foreground">
                    {snippet.code}
                  </pre>
                  <div className="mt-2 flex justify-end">
                    <CopyButton value={snippet.code} className="h-8" />
                  </div>
                </div>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </section>
    </>
  );
}
