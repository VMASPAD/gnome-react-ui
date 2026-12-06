'use client';

import { ChevronDown } from 'lucide-react';
import { Accordion } from '@/data/components/accordion';

export const FAQ_ITEMS = [
  {
    q: 'What is gnome-ui?',
    a: 'An open-source React component library built on Base UI primitives, styled with GNOME and Ubuntu Orange design tokens. Each component has live demos and copyable code in the docs.',
  },
  {
    q: 'Which frameworks does it support?',
    a: 'React, Next.js and Remix run the components directly. For Vue, Svelte and Angular we publish the design tokens and reference CSS, not components. For Flutter there is a Dart theme file. The Frameworks section above lists each level.',
  },
  {
    q: 'Is it accessible?',
    a: 'The components are built on Base UI, which provides keyboard interaction, focus management and ARIA semantics. We do not claim a formal conformance level, so test the flows in your own product.',
  },
  {
    q: 'How do I change the theme?',
    a: 'Colors are CSS variables. Set a data-theme attribute on the html element to switch between the built-in presets, or override the tokens yourself. Light and dark modes are included. Try it in the theme playground.',
  },
  {
    q: 'Can AI coding assistants use the docs?',
    a: 'Yes. The site publishes llms.txt and llms-full.txt, a component registry, and Markdown versions of the docs pages. See the AI agents guide for details.',
  },
  {
    q: 'What is the license?',
    a: 'MIT. You can use it in commercial and personal projects. gnome-ui is an independent project and is not affiliated with the GNOME Project or Canonical.',
  },
] as const;

export function Faq() {
  return (
    <Accordion.Root defaultValue={[FAQ_ITEMS[0].q]} className="overflow-hidden rounded-3xl border border-border bg-card">
      {FAQ_ITEMS.map((item) => (
        <Accordion.Item key={item.q} value={item.q} className="border-b border-border last:border-b-0">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-foreground outline-none transition-colors duration-200 ease-[var(--ease-gnome)] hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
              {item.q}
              <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-gnome)] group-data-[panel-open]:rotate-180" aria-hidden />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-300 ease-[var(--ease-gnome)] data-[ending-style]:h-0 data-[starting-style]:h-0">
            <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted-foreground">{item.a}</p>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
