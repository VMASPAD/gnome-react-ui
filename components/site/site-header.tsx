'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { AnimatedThemeToggler } from '@/components/animated-theme-toggler';
import { LogoMark } from '@/components/site/logo';
import { SearchTrigger } from '@/components/site/search-trigger';
import { cn } from '@/lib/cn';

const NAV = [
  { href: '/docs', label: 'Docs' },
  { href: '/docs/components/Button', label: 'Components' },
  { href: '/themes', label: 'Themes' },
  { href: '/#frameworks', label: 'Frameworks' },
  { href: '/#ai', label: 'AI' },
] as const;

const linkCls =
  'rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground outline-none transition-[background-color,color] duration-200 ease-[var(--ease-gnome)] hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring';

/** GNOME header-bar pill: logo, links, search trigger and theme toggle. Floats and stays pinned. */
export function SiteHeader({ repoUrl, version }: { repoUrl: string; version: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <div ref={wrapRef} className="pointer-events-auto relative w-full max-w-[920px]">
        <div
          className={cn(
            'gl-headerbar flex h-14 items-center gap-1 rounded-full border bg-background/90 pl-3 pr-2 backdrop-blur-xl backdrop-saturate-150',
            'transition-[box-shadow,background-color,border-color] duration-300 ease-[var(--ease-gnome)]',
            scrolled
              ? 'border-border shadow-[0_10px_40px_-12px_oklch(0_0_0/0.35)]'
              : 'border-border/60 shadow-[0_2px_12px_-6px_oklch(0_0_0/0.25)]',
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full py-1 pl-0.5 pr-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label="gnome-ui home"
          >
            <LogoMark size={28} />
            <span className="text-[15px] font-bold tracking-tight text-foreground">gnome-ui</span>
            <span className="hidden rounded-full border border-border/70 px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted-foreground lg:inline">
              v{version}
            </span>
          </Link>

          <nav aria-label="Primary" className="ml-2 hidden items-center gap-0.5 md:flex">
            {NAV.map(({ href, label }) => (
              <Link key={label} href={href} className={linkCls}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <SearchTrigger />
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="gnome-ui on GitHub (opens in a new tab)"
              className="hidden size-9 items-center justify-center rounded-full border border-border/70 bg-muted/60 text-muted-foreground outline-none transition-[background-color,color] duration-200 ease-[var(--ease-gnome)] hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex"
            >
              <Github className="size-4" aria-hidden />
            </a>
            <AnimatedThemeToggler className="size-9 rounded-full" aria-label="Toggle light and dark theme" />
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-full border border-border/70 bg-muted/60 text-foreground outline-none transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
            </button>
          </div>
        </div>

        <div
          id={menuId}
          className={cn(
            'gl-mobile-menu absolute inset-x-0 top-[calc(100%+0.5rem)] origin-top overflow-hidden rounded-3xl border border-border bg-background/95 p-2 shadow-2xl backdrop-blur-xl md:hidden',
            'transition-[opacity,transform,visibility] duration-200 ease-[var(--ease-gnome)]',
            open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
          )}
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV.map(({ href, label }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="rounded-2xl px-4 py-3 text-base font-medium text-foreground outline-none transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
              >
                {label}
              </Link>
            ))}
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="rounded-2xl px-4 py-3 text-base font-medium text-foreground outline-none transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
