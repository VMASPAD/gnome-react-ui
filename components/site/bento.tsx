import { Check, Keyboard } from 'lucide-react';
import { Reveal } from '@/components/site/reveal';
import { ThemeSwap } from '@/components/site/theme-swap';

function Cell({
  title,
  text,
  className = '',
  delay = 0,
  children,
}: {
  title: string;
  text: string;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="article" delay={delay} className={`gl-bento-cell group flex flex-col overflow-hidden rounded-3xl border border-border bg-card ${className}`}>
      <div className="gl-bento-stage relative flex min-h-[11.5rem] flex-1 items-center justify-center overflow-hidden border-b border-border bg-muted/40 p-6">
        {children}
      </div>
      <div className="p-6">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </Reveal>
  );
}

const CIRC = 2 * Math.PI * 30;

export function Bento() {
  return (
    <section aria-labelledby="bento-title" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Details</p>
        <h2 id="bento-title" className="mt-4 text-balance text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
          Small things, done properly
        </h2>
        <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          States, motion and theming come from tokens and the Base UI primitives underneath, not from one-off CSS.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-4 md:grid-cols-6">
        <Cell className="md:col-span-3" title="Loading states" text="Skeleton rows with a shimmer; swap them for content when data arrives.">
          <div className="w-full max-w-xs space-y-3" aria-hidden="true">
            <div className="flex items-center gap-3">
              <span className="gl-shimmer size-10 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2">
                <span className="gl-shimmer block h-3 w-3/4 rounded-full" />
                <span className="gl-shimmer block h-3 w-1/2 rounded-full" />
              </div>
            </div>
            <span className="gl-shimmer block h-3 w-full rounded-full" />
            <span className="gl-shimmer block h-3 w-5/6 rounded-full" />
          </div>
        </Cell>

        <Cell className="md:col-span-3" delay={80} title="Progress and meters" text="Determinate progress drawn with stroke-dashoffset; values stay in sync with ARIA.">
          <div className="flex items-center gap-6" aria-hidden="true">
            <svg viewBox="0 0 72 72" className="size-24 -rotate-90">
              <circle cx="36" cy="36" r="30" fill="none" strokeWidth="7" className="stroke-secondary" />
              <circle
                cx="36"
                cy="36"
                r="30"
                fill="none"
                strokeWidth="7"
                strokeLinecap="round"
                className="gl-pie stroke-[var(--brand-solid)]"
                style={{ strokeDasharray: CIRC, '--circ': CIRC } as React.CSSProperties}
              />
            </svg>
            <div className="w-28 space-y-2">
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <div className="gl-bar h-full rounded-full bg-chart-3" />
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <div className="gl-bar h-full rounded-full bg-[var(--brand-solid)] [animation-delay:200ms]" />
              </div>
            </div>
          </div>
        </Cell>

        <Cell className="md:col-span-2" delay={0} title="Focus you can see" text="A visible ring moves with the keyboard. Try Tab on any demo.">
          <div className="relative" aria-hidden="true">
            <div className="flex items-center gap-2">
              {['Back', 'Save', 'Next'].map((l) => (
                <span key={l} className="relative z-[1] flex h-9 w-16 items-center justify-center rounded-full border border-border bg-card text-sm font-medium text-foreground">
                  {l}
                </span>
              ))}
            </div>
            <span className="gl-focus-ring pointer-events-none absolute left-0 top-0 h-9 w-16 rounded-full border-2 border-[var(--brand-solid)]" />
            <span className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Keyboard className="size-3.5" /> <kbd className="rounded border border-border bg-card px-1.5 font-mono">Tab</kbd>
            </span>
          </div>
        </Cell>

        <Cell className="md:col-span-2" delay={80} title="Toasts that stack" text="A queue with swipe-to-dismiss and a stack that expands.">
          <div className="gl-toasts relative h-28 w-full max-w-[15rem]" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="gl-toast absolute inset-x-0 bottom-0 flex items-center gap-2.5 rounded-2xl border border-border bg-card px-3 py-2.5 shadow-lg"
                style={{ '--n': i } as React.CSSProperties}
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-success/15 text-success-foreground">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <span className="text-xs font-medium text-foreground">{['Saved', 'Synced', 'Uploaded'][i]}</span>
              </div>
            ))}
          </div>
        </Cell>

        <Cell className="md:col-span-2" delay={160} title="Theme presets" text="One data-theme attribute re-tints every component.">
          <ThemeSwap />
        </Cell>

        <Cell className="md:col-span-6" title="Built on Base UI" text="gnome-ui wraps unstyled, accessible primitives and applies GNOME tokens on top. You keep control of markup and classes.">
          <div className="gl-orbit relative size-52 sm:size-60" aria-hidden="true">
            <div className="absolute inset-0 rounded-full border border-dashed border-[var(--hairline-strong)]" />
            <div className="absolute inset-[22%] rounded-full border border-[var(--hairline)]" />
            <div className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-border bg-card text-xs font-bold text-foreground shadow-md">
              Base UI
            </div>
            <div className="gl-orbit-ring absolute inset-0">
              {['React', 'ARIA', 'Tokens', 'TS'].map((l, i) => (
                <span
                  key={l}
                  className="gl-orbit-item absolute left-1/2 top-1/2"
                  style={{ '--a': `${i * 90}deg` } as React.CSSProperties}
                >
                  <span className="gl-orbit-chip rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-sm">
                    {l}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </Cell>
      </div>
    </section>
  );
}
