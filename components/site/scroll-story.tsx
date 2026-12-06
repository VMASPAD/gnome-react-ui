'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { TextCursorInput, Layers, Navigation, Bell } from 'lucide-react';
import { FeedbackPanel, FormsPanel, NavigationPanel, OverlaysPanel } from '@/components/site/story-panels';
import { useMedia } from '@/components/site/use-media';
import { cn } from '@/lib/cn';

const STEPS = [
  { id: 'forms', label: 'Forms', icon: TextCursorInput, hint: 'Inputs, switches, sliders and checkboxes.' },
  { id: 'overlays', label: 'Overlays', icon: Layers, hint: 'Dialogs, popovers and tooltips with focus management.' },
  { id: 'navigation', label: 'Navigation', icon: Navigation, hint: 'Tabs and accordions with keyboard support.' },
  { id: 'feedback', label: 'Feedback', icon: Bell, hint: 'Progress, meters, alerts and toasts.' },
] as const;

/**
 * Pinned scroll narrative. On wide screens the window stays sticky while the scroll position
 * swaps the active panel. On narrow screens or with reduced motion the CSS un-pins it and
 * stacks all panels (see .gl-story-* in landing.css), so there is no motion and no hidden content.
 */
export function ScrollStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const stacked = useMedia('(max-width: 767px), (prefers-reduced-motion: reduce)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      const next = Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length));
      setActive((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      if (stacked) {
        document.getElementById(`story-panel-${STEPS[index].id}`)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
        return;
      }
      const top = track.getBoundingClientRect().top + window.scrollY;
      const range = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + ((index + 0.5) / STEPS.length) * range, behavior: reduced ? 'auto' : 'smooth' });
    },
    [stacked, reduced],
  );

  const panels = [
    <FormsPanel key="forms" />,
    <OverlaysPanel key="overlays" />,
    <NavigationPanel key="navigation" />,
    <FeedbackPanel key="feedback" active={active === 3 || stacked} reducedMotion={reduced} />,
  ];

  return (
    <div ref={trackRef} className="gl-story-track" style={{ '--steps': STEPS.length } as React.CSSProperties}>
      <div className="gl-story-sticky">
        <div className="gl-story-window overflow-hidden rounded-3xl border border-border bg-background shadow-[0_30px_90px_-30px_oklch(0_0_0/0.45)]">
          <div className="relative flex h-12 items-center justify-between border-b border-border bg-card px-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground" aria-hidden>
              gnome-ui
            </span>
            <p className="text-sm font-semibold text-foreground" aria-live="polite">
              {STEPS[active].label}
            </p>
            <span className="flex items-center gap-1.5" aria-hidden>
              <span className="size-5 rounded-full bg-muted" />
              <span className="size-5 rounded-full bg-muted" />
            </span>
            <span ref={barRef} className="gl-story-bar absolute inset-x-0 bottom-[-1px] h-0.5 origin-left bg-[var(--brand-solid)]" aria-hidden />
          </div>

          <div className="grid md:grid-cols-[13rem_1fr]">
            <nav aria-label="Component groups" className="flex gap-1 overflow-x-auto border-b border-border bg-sidebar/40 p-2 md:flex-col md:border-b-0 md:border-r md:p-3">
              {STEPS.map(({ id, label, icon: Icon }, i) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={active === i ? 'step' : undefined}
                  className={cn(
                    'flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3 py-2 text-left text-sm font-medium outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-gnome)] focus-visible:outline-2 focus-visible:outline-ring',
                    active === i ? 'bg-accent text-foreground' : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden />
                  {label}
                </button>
              ))}
            </nav>

            <div className="gl-story-stage relative min-h-[23rem] p-4 sm:p-6">
              {STEPS.map((step, i) => (
                <section
                  key={step.id}
                  id={`story-panel-${step.id}`}
                  aria-labelledby={`story-h-${step.id}`}
                  data-active={active === i ? '' : undefined}
                  inert={!stacked && active !== i}
                  className="gl-story-panel"
                >
                  <h3 id={`story-h-${step.id}`} className="mb-1 text-lg font-semibold text-foreground">
                    {step.label}
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">{step.hint}</p>
                  {panels[i]}
                </section>
              ))}
            </div>
          </div>
        </div>

        <p className="gl-scroll-hint" aria-hidden="true">
          <span className="gl-mouse">
            <span className="gl-mouse-wheel" />
          </span>
          Scroll to explore the components
        </p>
      </div>
    </div>
  );
}
