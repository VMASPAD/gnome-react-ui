import Link from 'next/link';
import { ArrowRight, Boxes, Keyboard, Palette } from 'lucide-react';
import { HeroWindow } from '@/components/site/hero-window';

function HeroFrame() {
  // Hairline "circuit" frame around the headline; drawn in on load (stroke-dashoffset).
  const common = { pathLength: 1 as const, className: 'gl-frame-path' };
  return (
    <svg
      className="gl-frame pointer-events-none absolute inset-0 -z-10 hidden h-full w-full md:block"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMin slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path {...common} style={{ '--d': '0ms' } as React.CSSProperties} d="M380 118 L470 34 H970 L1060 118" />
      <path {...common} style={{ '--d': '120ms' } as React.CSSProperties} d="M0 180 H118 L232 296 H330" />
      <path {...common} style={{ '--d': '200ms' } as React.CSSProperties} d="M1440 180 H1322 L1208 296 H1110" />
      <path {...common} style={{ '--d': '320ms' } as React.CSSProperties} d="M0 378 H132 L28 482" />
      <path {...common} style={{ '--d': '400ms' } as React.CSSProperties} d="M1440 378 H1308 L1412 482" />
      <path {...common} style={{ '--d': '520ms' } as React.CSSProperties} d="M96 620 L222 746 V900" />
      <path {...common} style={{ '--d': '600ms' } as React.CSSProperties} d="M1344 620 L1218 746 V900" />
    </svg>
  );
}

const delay = (i: number) => ({ '--i': i }) as React.CSSProperties;

export function Hero({ componentCount, themeCount, version }: { componentCount: number; themeCount: number; version: string }) {
  const strip = [
    {
      icon: Boxes,
      title: `${componentCount} documented components`,
      text: 'Base UI primitives with live demos and copyable code.',
    },
    {
      icon: Palette,
      title: `${themeCount} theme presets`,
      text: 'Switch the accent with one data-theme attribute. Light and dark included.',
    },
    {
      icon: Keyboard,
      title: 'Keyboard and screen reader ready',
      text: 'Focus handling and ARIA come from Base UI; every demo is tabbable.',
    },
  ];

  return (
    <section aria-labelledby="hero-title" className="gnome-scene gl-hero relative isolate overflow-hidden">
      <div className="gl-hero-glow absolute inset-0 -z-20" aria-hidden="true" />
      <HeroFrame />

      <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-32 text-center sm:pt-40">
        <p
          className="gl-hero-in mx-auto inline-flex items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--muted-foreground)]"
          style={delay(0)}
        >
          <span className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" aria-hidden />
          React · Base UI · MIT · v{version}
        </p>

        <h1
          id="hero-title"
          className="gl-hero-in mt-6 text-balance text-[clamp(2.1rem,8vw,5.25rem)] font-medium leading-[1.04] tracking-[-0.025em] text-foreground"
          style={delay(1)}
        >
          <span className="block">Build GNOME-native</span>
          <span className="block">
            React{' '}
            <span className="gl-chip" aria-hidden="true">
              <span className="gl-chip-thumb" />
            </span>{' '}
            interfaces
          </span>
        </h1>

        <p
          className="gl-hero-in mx-auto mt-6 max-w-[40rem] text-pretty text-base leading-relaxed text-[color:var(--muted-foreground)] sm:text-lg"
          style={delay(3)}
        >
          Accessible, themeable components on Base UI with Ubuntu Orange tokens, light and dark modes, and docs you can
          try live.
        </p>

        <div className="gl-hero-in mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={delay(4)}>
          <Link href="/docs" className="gl-btn gl-btn-primary w-full sm:w-auto">
            Get started
            <ArrowRight className="gl-btn-arrow size-4" aria-hidden />
          </Link>
          <Link href="/docs/components/Button" className="gl-btn gl-btn-ghost w-full sm:w-auto">
            Browse {componentCount} components
          </Link>
        </div>

        <ul
          className="gl-hero-in mx-auto mt-16 grid max-w-4xl grid-cols-1 border-t border-[var(--hairline)] pt-10 text-center sm:grid-cols-3 sm:pt-12"
          style={delay(5)}
        >
          {strip.map(({ icon: Icon, title, text }) => (
            <li key={title} className="gl-strip-item flex flex-col items-center gap-3 px-5 py-5 sm:py-0">
              <span className="flex h-9 w-14 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-white/5 shadow-[inset_0_1px_2px_-0.5px_rgb(255_255_255/0.12)]">
                <Icon className="size-[18px] text-foreground" aria-hidden />
              </span>
              <h2 className="text-[15px] font-medium text-foreground">{title}</h2>
              <p className="max-w-[16rem] text-sm leading-relaxed text-[color:var(--muted-foreground)]">{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="gl-hero-in relative mx-auto max-w-[1040px] px-3 sm:px-6" style={delay(7)}>
        <HeroWindow />
      </div>
    </section>
  );
}
