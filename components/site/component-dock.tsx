import Link from 'next/link';
import {
  AppWindow,
  BellRing,
  ChevronsUpDown,
  ListCollapse,
  Menu as MenuIcon,
  MessageSquareText,
  MousePointerClick,
  PanelTop,
  SlidersHorizontal,
  SquareCheck,
  ToggleRight,
  LoaderCircle,
  type LucideIcon,
} from 'lucide-react';
import { Reveal } from '@/components/site/reveal';

const DOCK: { name: string; icon: LucideIcon }[] = [
  { name: 'Button', icon: MousePointerClick },
  { name: 'Switch', icon: ToggleRight },
  { name: 'Tabs', icon: PanelTop },
  { name: 'Dialog', icon: AppWindow },
  { name: 'Slider', icon: SlidersHorizontal },
  { name: 'Toast', icon: BellRing },
  { name: 'Select', icon: ChevronsUpDown },
  { name: 'Tooltip', icon: MessageSquareText },
  { name: 'Accordion', icon: ListCollapse },
  { name: 'Progress', icon: LoaderCircle },
  { name: 'Checkbox', icon: SquareCheck },
  { name: 'Menu', icon: MenuIcon },
];

/** GNOME-dash-style row of component launchers. Neighbour scaling is pure CSS (:hover / :has). */
export function ComponentDock({ available, total }: { available: Set<string>; total: number }) {
  const items = DOCK.filter((d) => available.has(d.name));
  return (
    <section aria-labelledby="dock-title" className="gl-scene-gradient gnome-scene relative isolate overflow-hidden">
      <div className="mx-auto max-w-5xl px-5 pb-24 pt-24 text-center sm:pt-28">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--muted-foreground)]">
            Component dock
          </p>
          <h2 id="dock-title" className="mt-4 text-balance text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
            Pick a component. Drop it in.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-[color:var(--muted-foreground)] sm:text-lg">
            {total} documented components, each with a live demo and copyable code. Hover the dash, then open one.
          </p>
        </Reveal>

        <Reveal className="mt-14" delay={120} variant="scale">
          <ul className="gl-dock mx-auto flex max-w-full flex-wrap items-end justify-center gap-2 rounded-[2rem] border border-[var(--hairline-strong)] bg-black/25 px-4 pb-3 pt-4 backdrop-blur-md sm:flex-nowrap sm:gap-1.5 sm:px-5">
            {items.map(({ name, icon: Icon }) => (
              <li key={name} className="gl-dock-item">
                <Link href={`/docs/components/${name}`} aria-label={`${name} component docs`} className="gl-dock-link">
                  <span className="gl-dock-tile">
                    <Icon className="size-6 text-white sm:size-7" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="gl-dock-label" aria-hidden="true">
                    {name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-[color:var(--muted-foreground)]">
            <Link href="/docs/components/Button" className="gl-link-underline text-foreground">
              See all {total} components
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
