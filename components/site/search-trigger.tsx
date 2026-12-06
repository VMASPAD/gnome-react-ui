'use client';

import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { cn } from '@/lib/cn';

/** Opens the Fumadocs search dialog (Cmd/Ctrl+K is already wired by RootProvider). */
export function SearchTrigger({ className, compact = false }: { className?: string; compact?: boolean }) {
  const { setOpenSearch, enabled } = useSearchContext();
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(/mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent));
  }, []);

  if (!enabled) return null;

  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      aria-label="Search the documentation"
      className={cn(
        'gl-search group inline-flex h-9 items-center gap-2 rounded-full border border-border/70 bg-muted/60 px-3 text-sm text-muted-foreground outline-none',
        'transition-[background-color,border-color,color] duration-200 ease-[var(--ease-gnome)] hover:border-border hover:bg-muted hover:text-foreground',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    >
      <Search className="size-4 shrink-0" aria-hidden />
      {compact ? null : (
        <>
          <span className="hidden min-w-[7.5rem] text-left md:inline">Search components</span>
          <kbd className="hidden rounded-md border border-border/80 bg-background/60 px-1.5 py-0.5 font-mono text-[11px] leading-none text-muted-foreground md:inline-block">
            {isMac ? '⌘ K' : 'Ctrl K'}
          </kbd>
        </>
      )}
    </button>
  );
}
