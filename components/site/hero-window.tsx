'use client';

import { useEffect, useState } from 'react';
import { Bell, Check, Palette, Wifi, X } from 'lucide-react';
import { Tabs } from '@/data/components/tabs';
import { Switch } from '@/data/components/switch';
import { Slider } from '@/data/components/slider';
import { Checkbox } from '@/data/components/checkbox';
import { Progress } from '@/data/components/progress';
import { Toast } from '@/data/components/toast';
import { Field } from '@/data/components/field';
import { useMedia } from '@/components/site/use-media';
import { cn } from '@/lib/cn';

const ACCENTS = [
  { id: 'orange', label: 'Orange', color: 'oklch(0.65 0.18 35)' },
  { id: 'blue', label: 'Blue', color: 'oklch(0.62 0.16 250)' },
  { id: 'green', label: 'Green', color: 'oklch(0.62 0.16 150)' },
  { id: 'violet', label: 'Violet', color: 'oklch(0.6 0.2 300)' },
] as const;
type AccentId = (typeof ACCENTS)[number]['id'];

const switchRoot =
  'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-input outline-none transition-colors duration-200 ease-[var(--ease-gnome)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[checked]:bg-[var(--brand-solid)]';
const switchThumb =
  'pointer-events-none block size-5 translate-x-0 rounded-full bg-white shadow transition-transform duration-200 ease-[var(--ease-gnome)] data-[checked]:translate-x-5';
const checkboxCls =
  'flex size-5 shrink-0 items-center justify-center rounded-md border border-input bg-card text-white outline-none transition-colors duration-200 hover:border-[var(--hairline-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[checked]:border-transparent data-[checked]:bg-[var(--brand-solid)]';
const tabCls =
  'relative flex w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm font-medium text-muted-foreground outline-none transition-[background-color,color] duration-200 ease-[var(--ease-gnome)] hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring data-[active]:bg-accent data-[active]:text-foreground';
const row = 'flex items-center justify-between gap-4 px-4 py-3.5';

function ToastRegion() {
  const { toasts } = Toast.useToastManager();
  return (
    <>
      {toasts.map((toast) => (
        <Toast.Root
          key={toast.id}
          toast={toast}
          className="relative flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3 overflow-hidden rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-xl outline-none transition-[transform,opacity] duration-300 ease-[var(--ease-gnome)] data-[starting-style]:translate-y-3 data-[starting-style]:opacity-0 data-[ending-style]:translate-x-[120%] data-[ending-style]:opacity-0 motion-reduce:transition-none"
        >
          <Toast.Content className="flex min-w-0 flex-1 items-start gap-3">
            <Bell className="mt-0.5 size-4 shrink-0 text-[color:var(--brand-text)]" aria-hidden />
            <div className="min-w-0 flex-1">
              <Toast.Title className="text-sm font-medium text-foreground" />
              <Toast.Description className="mt-0.5 text-xs text-muted-foreground" />
            </div>
            <Toast.Close
              aria-label="Dismiss notification"
              className="flex size-6 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <X className="size-3.5" aria-hidden />
            </Toast.Close>
          </Toast.Content>
        </Toast.Root>
      ))}
    </>
  );
}

function TestToastButton() {
  const manager = Toast.useToastManager();
  const [n, setN] = useState(0);
  return (
    <button
      type="button"
      className="gl-btn gl-btn-primary gl-btn-sm"
      onClick={() => {
        const next = n + 1;
        setN(next);
        manager.add({ title: 'Test notification', description: `Sent from a live gnome-ui Toast (${next}).` });
      }}
    >
      Send test notification
    </button>
  );
}

function DownloadProgress({ paused }: { paused: boolean }) {
  const [value, setValue] = useState(34);
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setValue((v) => (v >= 100 ? 8 : Math.min(100, v + 6))), 700);
    return () => window.clearInterval(id);
  }, [paused]);
  return (
    <Progress.Root value={value} className="flex w-full flex-col gap-2 px-4 py-3.5">
      <div className="flex items-center justify-between text-sm">
        <Progress.Label className="font-medium text-foreground">Downloading system updates</Progress.Label>
        <Progress.Value className="tabular-nums text-muted-foreground" />
      </div>
      <Progress.Track className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <Progress.Indicator className="h-full rounded-full bg-[var(--brand-solid)] transition-[width] duration-500 ease-[var(--ease-gnome)]" />
      </Progress.Track>
    </Progress.Root>
  );
}

/** Live GNOME-style Settings window built from the real gnome-ui components. */
export function HeroWindow() {
  const [dark, setDark] = useState(true);
  const [accent, setAccent] = useState<AccentId>('orange');
  const [scale, setScale] = useState(100);
  const [tab, setTab] = useState<string>('appearance');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const narrow = useMedia('(max-width: 639px)');

  const title = tab === 'appearance' ? 'Appearance' : tab === 'network' ? 'Network' : 'Notifications';

  return (
    <Toast.Provider>
      <div
        className={cn(
          'gl-window gl-recompute overflow-hidden rounded-t-2xl border border-b-0 border-[var(--hairline-strong)] bg-background text-foreground shadow-[0_-8px_80px_-10px_color-mix(in_oklab,var(--primary)_35%,transparent)]',
          dark ? 'gnome-tokens-dark' : 'gnome-tokens-light',
        )}
        data-accent={accent}
        role="group"
        aria-label="Live demo: a settings window made with gnome-ui components"
      >
        {/* libadwaita-style header bar */}
        <div className="flex h-12 items-center justify-between border-b border-border bg-card px-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground" aria-hidden>
            gnome-ui
          </span>
          <p className="text-sm font-semibold text-foreground" aria-live="polite">
            {title}
          </p>
          <span className="flex items-center gap-1.5" aria-hidden>
            <span className="size-5 rounded-full bg-muted" />
            <span className="size-5 rounded-full bg-muted" />
            <span className="size-5 rounded-full bg-muted" />
          </span>
        </div>

        <Tabs.Root
          value={tab}
          onValueChange={(v) => setTab(String(v))}
          orientation={narrow ? 'horizontal' : 'vertical'}
          className="flex min-h-[21rem] flex-col sm:flex-row"
        >
          <Tabs.List
            aria-label="Settings sections"
            className="flex shrink-0 gap-1 overflow-x-auto border-b border-border bg-sidebar/40 p-2 sm:w-52 sm:flex-col sm:border-b-0 sm:border-r sm:p-3"
          >
            <Tabs.Tab value="appearance" className={tabCls}>
              <Palette className="size-4 shrink-0" aria-hidden /> Appearance
            </Tabs.Tab>
            <Tabs.Tab value="network" className={tabCls}>
              <Wifi className="size-4 shrink-0" aria-hidden /> Network
            </Tabs.Tab>
            <Tabs.Tab value="notifications" className={tabCls}>
              <Bell className="size-4 shrink-0" aria-hidden /> Notifications
            </Tabs.Tab>
          </Tabs.List>

          <div className="min-w-0 flex-1 bg-background p-4 text-left sm:p-6">
            <Tabs.Panel value="appearance" className="gl-panel-in outline-none">
              <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                <Field.Root className={row}>
                  <Field.Label htmlFor="hero-dark-style" className="text-sm font-medium text-foreground">
                    Dark style
                    <span className="block text-xs font-normal text-muted-foreground">Flips this window&apos;s tokens live.</span>
                  </Field.Label>
                  <Switch.Root id="hero-dark-style" checked={dark} onCheckedChange={setDark} className={switchRoot}>
                    <Switch.Thumb className={switchThumb} />
                  </Switch.Root>
                </Field.Root>

                <div className={row}>
                  <span id="hero-accent-label" className="text-sm font-medium text-foreground">
                    Accent color
                  </span>
                  <div role="group" aria-labelledby="hero-accent-label" className="flex items-center gap-2">
                    {ACCENTS.map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        aria-label={a.label}
                        aria-pressed={accent === a.id}
                        onClick={() => setAccent(a.id)}
                        className={cn(
                          'flex size-7 items-center justify-center rounded-full border-2 outline-none transition-[transform,border-color] duration-200 ease-[var(--ease-gnome)] hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                          accent === a.id ? 'border-foreground' : 'border-transparent',
                        )}
                        style={{ background: a.color }}
                      >
                        {accent === a.id ? <Check className="size-3.5 text-white" strokeWidth={3} aria-hidden /> : null}
                      </button>
                    ))}
                  </div>
                </div>

                <Slider.Root value={scale} min={80} max={140} step={5} onValueChange={(v) => setScale(Number(v))} className="flex flex-col gap-2 px-4 py-3.5">
                  <div className="flex items-center justify-between text-sm">
                    <span id="hero-scale-label" className="font-medium text-foreground">Text scaling</span>
                    <span className="tabular-nums text-muted-foreground">{scale}%</span>
                  </div>
                  <Slider.Control className="relative flex w-full items-center py-1.5">
                    <Slider.Track className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <Slider.Indicator className="h-full bg-[var(--brand-solid)]" />
                    </Slider.Track>
                    <Slider.Thumb
                      aria-label="Text scaling"
                      className="block size-4 rounded-full border border-[var(--brand-solid)] bg-white shadow outline-none transition-transform duration-200 ease-[var(--ease-gnome)] hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    />
                  </Slider.Control>
                </Slider.Root>
              </div>
              <p className="mt-4 text-muted-foreground transition-[font-size] duration-200 ease-[var(--ease-gnome)]" style={{ fontSize: `${(scale / 100) * 0.875}rem` }}>
                The quick orange fox jumps over the lazy dog.
              </p>
            </Tabs.Panel>

            <Tabs.Panel value="network" className="gl-panel-in outline-none">
              <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                <Field.Root className={row}>
                  <Field.Label htmlFor="hero-wifi" className="text-sm font-medium text-foreground">
                    Wi-Fi
                    <span className="block text-xs font-normal text-muted-foreground">Demo only. Nothing is connected.</span>
                  </Field.Label>
                  <Switch.Root id="hero-wifi" defaultChecked className={switchRoot}>
                    <Switch.Thumb className={switchThumb} />
                  </Switch.Root>
                </Field.Root>
                <Field.Root className={row}>
                  <Field.Label htmlFor="hero-vpn" className="text-sm font-medium text-foreground">
                    VPN
                  </Field.Label>
                  <Switch.Root id="hero-vpn" className={switchRoot}>
                    <Switch.Thumb className={switchThumb} />
                  </Switch.Root>
                </Field.Root>
                <DownloadProgress paused={reduced} />
              </div>
            </Tabs.Panel>

            <Tabs.Panel value="notifications" className="gl-panel-in outline-none">
              <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {[
                  { id: 'hero-dnd', label: 'Do not disturb', checked: false },
                  { id: 'hero-lock', label: 'Show on lock screen', checked: true },
                  { id: 'hero-sound', label: 'Play sounds', checked: true },
                ].map((item) => (
                  <label key={item.id} htmlFor={item.id} className={cn(row, 'cursor-pointer select-none text-sm font-medium text-foreground')}>
                    {item.label}
                    <Checkbox.Root id={item.id} defaultChecked={item.checked} className={checkboxCls}>
                      <Checkbox.Indicator className="flex items-center justify-center">
                        <Check className="size-3.5" strokeWidth={3} aria-hidden />
                      </Checkbox.Indicator>
                    </Checkbox.Root>
                  </label>
                ))}
              </div>
              <div className="mt-4">
                <TestToastButton />
              </div>
            </Tabs.Panel>
          </div>
        </Tabs.Root>
      </div>

      <Toast.Portal>
        <Toast.Viewport className="pointer-events-none fixed bottom-4 right-4 z-[60] flex flex-col-reverse items-end gap-2 [&>*]:pointer-events-auto">
          <ToastRegion />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
