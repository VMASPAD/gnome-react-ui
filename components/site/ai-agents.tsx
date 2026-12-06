import Link from 'next/link';
import { ArrowRight, Bot } from 'lucide-react';
import { Reveal } from '@/components/site/reveal';
import { CopyField } from '@/components/site/copy-button';

export function AiAgents({ siteUrl, repoUrl }: { siteUrl: string; repoUrl: string }) {
  return (
    <section id="ai" aria-labelledby="ai-title" className="scroll-mt-24 mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <Bot className="size-3.5" aria-hidden /> For AI agents
          </p>
          <h2 id="ai-title" className="mt-4 text-balance text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
            Docs that coding agents can read
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Point your assistant at the machine-readable docs: a short index, the full text, and a component registry.
            Every docs page is also available as Markdown by adding <code className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.85em]">.mdx</code> to its URL.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/docs/ai" className="gl-btn gl-btn-solid-contrast">
              Read the AI guide
              <ArrowRight className="gl-btn-arrow size-4" aria-hidden />
            </Link>
            <a href={`${repoUrl}/blob/main/AGENTS.md`} target="_blank" rel="noopener noreferrer" className="gl-btn gl-btn-outline">
              AGENTS.md
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Reveal>

        <Reveal className="space-y-3" delay={120}>
          <CopyField id="ai-llms" label="llms.txt" value={`${siteUrl}/llms.txt`} />
          <CopyField id="ai-llms-full" label="llms-full.txt" value={`${siteUrl}/llms-full.txt`} />
          <CopyField id="ai-registry" label="registry.json" value={`${siteUrl}/registry.json`} />
        </Reveal>
      </div>
    </section>
  );
}
