'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Tabs } from '@/data/components/tabs';
import { CopyButton } from '@/components/site/copy-button';

const MANAGERS = [
  { id: 'npm', cmd: 'npm install gnome-ui' },
  { id: 'pnpm', cmd: 'pnpm add gnome-ui' },
  { id: 'yarn', cmd: 'yarn add gnome-ui' },
  { id: 'bun', cmd: 'bun add gnome-ui' },
] as const;

const USAGE = `import { Button } from "gnome-ui/button";

export function Example() {
  return <Button>Save changes</Button>;
}`;

export function InstallTabs({ npmUrl, repoUrl }: { npmUrl: string; repoUrl: string }) {
  return (
    <div className="mx-auto w-full max-w-2xl text-left">
      <Tabs.Root defaultValue="npm" className="overflow-hidden rounded-3xl border border-[var(--hairline-strong)] bg-card shadow-2xl">
        <Tabs.List aria-label="Package manager" className="relative flex gap-1 border-b border-border bg-muted/50 p-2">
          {MANAGERS.map((m) => (
            <Tabs.Tab
              key={m.id}
              value={m.id}
              className="relative z-[1] rounded-full px-4 py-1.5 font-mono text-sm text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-gnome)] hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring data-[active]:text-foreground"
            >
              {m.id}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator className="absolute left-[var(--active-tab-left)] top-[var(--active-tab-top)] z-0 h-[var(--active-tab-height)] w-[var(--active-tab-width)] rounded-full bg-background shadow-sm ring-1 ring-border transition-[left,width] duration-300 ease-[var(--ease-gnome)]" />
        </Tabs.List>
        {MANAGERS.map((m) => (
          <Tabs.Panel key={m.id} value={m.id} className="gl-panel-in outline-none">
            <div className="flex items-center justify-between gap-3 px-5 py-5">
              <code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-[15px] text-foreground">
                <span className="select-none text-[color:var(--brand-text)]">$ </span>
                {m.cmd}
              </code>
              <CopyButton value={m.cmd} label="Copy" />
            </div>
          </Tabs.Panel>
        ))}
        <div className="border-t border-border bg-background/50 px-5 py-4">
          <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-muted-foreground">
            <code>{USAGE}</code>
          </pre>
        </div>
      </Tabs.Root>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/docs" className="gl-btn gl-btn-primary w-full sm:w-auto">
          Read the docs
          <ArrowRight className="gl-btn-arrow size-4" aria-hidden />
        </Link>
        <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="gl-btn gl-btn-ghost w-full sm:w-auto">
          Star on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href={npmUrl} target="_blank" rel="noopener noreferrer" className="gl-btn gl-btn-ghost w-full sm:w-auto">
          View on npm
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
