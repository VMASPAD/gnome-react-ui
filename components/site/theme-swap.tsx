'use client';

import { useEffect, useState } from 'react';
import { useMedia } from '@/components/site/use-media';
import { cn } from '@/lib/cn';

const PRESETS = [
  { id: 'default', label: 'Ubuntu Orange', color: 'oklch(0.65 0.18 35)' },
  { id: 'cyan', label: 'Cyan', color: 'oklch(0.62 0.16 230)' },
  { id: 'green', label: 'Green', color: 'oklch(0.6 0.16 150)' },
] as const;

/** Mini card whose `data-theme` swaps between presets (scoped locally, the page theme is untouched). */
export function ThemeSwap() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useMedia('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % PRESETS.length), 2400);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  const preset = PRESETS[index];

  return (
    <div
      className="flex h-full flex-col items-center justify-center gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="gl-themeswap gl-recompute w-full max-w-[15rem] rounded-2xl border border-border bg-card p-4 shadow-lg"
        data-theme={preset.id}
      >
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-[color:var(--brand-text)]">
            {preset.label}
          </span>
          <span className="relative h-5 w-9 rounded-full bg-[var(--brand-solid)] transition-colors duration-500">
            <span className="absolute right-0.5 top-0.5 size-4 rounded-full bg-white" />
          </span>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-secondary">
          <div className="h-full w-2/3 rounded-full bg-[var(--brand-solid)] transition-colors duration-500" />
        </div>
        <div className="mt-4 inline-flex h-8 items-center rounded-full bg-[var(--brand-solid)] px-4 text-xs font-semibold text-[color:var(--brand-on-solid)] transition-colors duration-500">
          Primary action
        </div>
      </div>
      <div role="group" aria-label="Preview a theme preset" className="flex items-center gap-2">
        {PRESETS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-label={p.label}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
            className={cn(
              'size-6 rounded-full border-2 outline-none transition-[transform,border-color] duration-200 ease-[var(--ease-gnome)] hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
              index === i ? 'border-foreground' : 'border-transparent',
            )}
            style={{ background: p.color }}
          />
        ))}
      </div>
    </div>
  );
}
