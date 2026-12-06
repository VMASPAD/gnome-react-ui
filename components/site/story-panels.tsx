'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, Bell, Check, ChevronDown, Info, Settings, X } from 'lucide-react';
import { Tabs } from '@/data/components/tabs';
import { Switch } from '@/data/components/switch';
import { Slider } from '@/data/components/slider';
import { Checkbox } from '@/data/components/checkbox';
import { Progress } from '@/data/components/progress';
import { Meter } from '@/data/components/meter';
import { Toast } from '@/data/components/toast';
import { Field } from '@/data/components/field';
import { Dialog } from '@/data/components/dialog';
import { Popover } from '@/data/components/popover';
import { Tooltip } from '@/data/components/tooltip';
import { Accordion } from '@/data/components/accordion';
import { Input } from '@/data/components/input';

const btn =
  'inline-flex h-9 items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground outline-none transition-[background-color,transform] duration-200 ease-[var(--ease-gnome)] hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.97]';
const btnSolid =
  'inline-flex h-9 items-center justify-center gap-2 rounded-full bg-[var(--brand-solid)] px-4 text-sm font-semibold text-[color:var(--brand-on-solid)] outline-none transition-[filter,transform] duration-200 ease-[var(--ease-gnome)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.97]';
const switchRoot =
  'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-input outline-none transition-colors duration-200 ease-[var(--ease-gnome)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[checked]:bg-[var(--brand-solid)]';
const switchThumb =
  'pointer-events-none block size-5 translate-x-0 rounded-full bg-white shadow transition-transform duration-200 ease-[var(--ease-gnome)] data-[checked]:translate-x-5';
const checkbox =
  'flex size-5 shrink-0 items-center justify-center rounded-md border border-input bg-card text-white outline-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[checked]:border-transparent data-[checked]:bg-[var(--brand-solid)]';
const group = 'divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card';
const row = 'flex items-center justify-between gap-4 px-4 py-3';
const popup =
  'z-50 rounded-2xl border border-border bg-popover p-4 text-popover-foreground shadow-xl outline-none origin-[var(--transform-origin)] transition-[transform,opacity] duration-150 ease-[var(--ease-gnome)] data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0';

/* ── 1. Forms ────────────────────────────────────────────────────────────── */
export function FormsPanel() {
  const [volume, setVolume] = useState(65);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className={group}>
        <div className="space-y-2 px-4 py-3.5">
          <label htmlFor="story-name" className="text-sm font-medium text-foreground">
            Display name
          </label>
          <Input
            id="story-name"
            defaultValue="Ada Lovelace"
            autoComplete="off"
            className="flex h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition-[border-color,box-shadow] duration-200 ease-[var(--ease-gnome)] placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/40"
          />
        </div>
        <Field.Root className={row}>
          <Field.Label htmlFor="story-sync" className="text-sm font-medium text-foreground">
            Sync settings
          </Field.Label>
          <Switch.Root id="story-sync" defaultChecked className={switchRoot}>
            <Switch.Thumb className={switchThumb} />
          </Switch.Root>
        </Field.Root>
      </div>

      <div className={group}>
        <Slider.Root value={volume} onValueChange={(v) => setVolume(Number(v))} className="flex flex-col gap-2 px-4 py-3.5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">Volume</span>
            <span className="tabular-nums text-muted-foreground">{volume}%</span>
          </div>
          <Slider.Control className="relative flex w-full items-center py-1.5">
            <Slider.Track className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <Slider.Indicator className="h-full bg-[var(--brand-solid)]" />
            </Slider.Track>
            <Slider.Thumb
              aria-label="Volume"
              className="block size-4 rounded-full border border-[var(--brand-solid)] bg-white shadow outline-none transition-transform duration-200 ease-[var(--ease-gnome)] hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
          </Slider.Control>
        </Slider.Root>
        {['Automatic updates', 'Send crash reports'].map((label, i) => (
          <label key={label} htmlFor={`story-check-${i}`} className={`${row} cursor-pointer select-none text-sm font-medium text-foreground`}>
            {label}
            <Checkbox.Root id={`story-check-${i}`} defaultChecked={i === 0} className={checkbox}>
              <Checkbox.Indicator className="flex items-center justify-center">
                <Check className="size-3.5" strokeWidth={3} aria-hidden />
              </Checkbox.Indicator>
            </Checkbox.Root>
          </label>
        ))}
      </div>
    </div>
  );
}

/* ── 2. Overlays ─────────────────────────────────────────────────────────── */
export function OverlaysPanel() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <Dialog.Root>
          <Dialog.Trigger className={btnSolid}>
            <Settings className="size-4" aria-hidden /> Open dialog
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 z-[70] min-h-dvh bg-black/50 backdrop-blur-sm transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
            <Dialog.Popup className="fixed left-1/2 top-1/2 z-[71] w-[24rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl outline-none transition-[transform,opacity] duration-200 ease-[var(--ease-gnome)] data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <Dialog.Title className="text-base font-semibold">Discard changes?</Dialog.Title>
                <Dialog.Close aria-label="Close dialog" className="flex size-7 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">
                  <X className="size-4" aria-hidden />
                </Dialog.Close>
              </div>
              <Dialog.Description className="px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                This is a real gnome-ui Dialog: focus is trapped, Escape closes it and focus returns to the trigger.
              </Dialog.Description>
              <div className="flex justify-end gap-2 border-t border-border px-5 py-3">
                <Dialog.Close className={btn}>Cancel</Dialog.Close>
                <Dialog.Close className={btnSolid}>Discard</Dialog.Close>
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>

        <Popover.Root>
          <Popover.Trigger render={<button type="button" className={btn} />}>
            <Bell className="size-4" aria-hidden /> Popover
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner sideOffset={8} className="z-[70] outline-none">
              <Popover.Popup className={`${popup} w-64`}>
                <Popover.Title className="text-sm font-semibold">You are all caught up</Popover.Title>
                <Popover.Description className="mt-1 text-sm text-muted-foreground">
                  Anchored, collision-aware and dismissible with Escape.
                </Popover.Description>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>

      <Tooltip.Provider delay={200} closeDelay={80}>
        <div className="inline-flex w-fit items-center gap-1 rounded-2xl border border-border bg-card p-1.5">
          {[
            { icon: Info, label: 'Information' },
            { icon: Bell, label: 'Notifications' },
            { icon: Settings, label: 'Preferences' },
          ].map(({ icon: Icon, label }) => (
            <Tooltip.Root key={label}>
              <Tooltip.Trigger
                render={<button type="button" aria-label={label} />}
                className="flex size-9 items-center justify-center rounded-xl text-muted-foreground outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-gnome)] hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:scale-95"
              >
                <Icon className="size-4" aria-hidden />
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Positioner sideOffset={8} className="z-[70]">
                  <Tooltip.Popup className="rounded-xl bg-foreground px-2.5 py-1.5 text-xs font-medium text-background shadow-lg transition-[opacity,transform] duration-150 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
                    {label}
                  </Tooltip.Popup>
                </Tooltip.Positioner>
              </Tooltip.Portal>
            </Tooltip.Root>
          ))}
        </div>
      </Tooltip.Provider>
    </div>
  );
}

/* ── 3. Navigation ───────────────────────────────────────────────────────── */
export function NavigationPanel() {
  return (
    <div className="flex flex-col gap-5">
      <Tabs.Root defaultValue="overview" className="rounded-2xl border border-border bg-card">
        <Tabs.List aria-label="Project sections" className="relative flex border-b border-border px-2">
          {['overview', 'activity', 'settings'].map((v) => (
            <Tabs.Tab
              key={v}
              value={v}
              className="relative px-4 py-3 text-sm font-medium capitalize text-muted-foreground outline-none transition-colors duration-200 hover:text-foreground focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-ring data-[active]:text-foreground"
            >
              {v}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator className="absolute bottom-0 left-[var(--active-tab-left)] h-0.5 w-[var(--active-tab-width)] rounded-full bg-[var(--brand-solid)] transition-[left,width] duration-300 ease-[var(--ease-gnome)]" />
        </Tabs.List>
        <Tabs.Panel value="overview" className="gl-panel-in p-4 text-sm text-muted-foreground outline-none">
          An animated indicator follows the active tab. Arrow keys move between tabs.
        </Tabs.Panel>
        <Tabs.Panel value="activity" className="gl-panel-in p-4 text-sm text-muted-foreground outline-none">
          Panels only render what you need; content cross-fades on change.
        </Tabs.Panel>
        <Tabs.Panel value="settings" className="gl-panel-in p-4 text-sm text-muted-foreground outline-none">
          Tokens decide the colors, so every theme preset works here.
        </Tabs.Panel>
      </Tabs.Root>

      <Accordion.Root defaultValue={['a']} className="overflow-hidden rounded-2xl border border-border bg-card">
        {[
          { v: 'a', q: 'Does it follow the WAI-ARIA patterns?', a: 'Disclosure semantics, aria-expanded and keyboard support come from Base UI.' },
          { v: 'b', q: 'Can I restyle it?', a: 'Yes. Parts are unstyled primitives; the styles are Tailwind classes on tokens.' },
        ].map((item) => (
          <Accordion.Item key={item.v} value={item.v} className="border-b border-border last:border-b-0">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-foreground outline-none transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring">
                {item.q}
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-gnome)] group-data-[panel-open]:rotate-180" aria-hidden />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-200 ease-[var(--ease-gnome)] data-[ending-style]:h-0 data-[starting-style]:h-0">
              <p className="px-4 pb-3 text-sm text-muted-foreground">{item.a}</p>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}

/* ── 4. Feedback ─────────────────────────────────────────────────────────── */
function StoryToastRegion() {
  const { toasts } = Toast.useToastManager();
  return (
    <>
      {toasts.map((toast) => (
        <Toast.Root
          key={toast.id}
          toast={toast}
          className="relative flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-xl outline-none transition-[transform,opacity] duration-300 ease-[var(--ease-gnome)] data-[starting-style]:translate-y-3 data-[starting-style]:opacity-0 data-[ending-style]:translate-x-[120%] data-[ending-style]:opacity-0 motion-reduce:transition-none"
        >
          <Toast.Content className="flex min-w-0 flex-1 items-start gap-3">
            <Check className="mt-0.5 size-4 shrink-0 text-success-foreground" aria-hidden />
            <div className="min-w-0 flex-1">
              <Toast.Title className="text-sm font-medium" />
              <Toast.Description className="mt-0.5 text-xs text-muted-foreground" />
            </div>
            <Toast.Close aria-label="Dismiss" className="flex size-6 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring">
              <X className="size-3.5" aria-hidden />
            </Toast.Close>
          </Toast.Content>
        </Toast.Root>
      ))}
    </>
  );
}

function SaveButton() {
  const manager = Toast.useToastManager();
  return (
    <button
      type="button"
      className={btnSolid}
      onClick={() => manager.add({ title: 'Changes saved', description: 'Your workspace is up to date.' })}
    >
      Show toast
    </button>
  );
}

export function FeedbackPanel({ active, reducedMotion }: { active: boolean; reducedMotion: boolean }) {
  const [value, setValue] = useState(22);
  useEffect(() => {
    if (!active) return;
    if (reducedMotion) {
      setValue(72);
      return;
    }
    setValue(18);
    const id = window.setInterval(() => setValue((v) => (v >= 96 ? 18 : v + 7)), 650);
    return () => window.clearInterval(id);
  }, [active, reducedMotion]);

  return (
    <Toast.Provider>
      <div className="grid gap-4 md:grid-cols-2">
        <div className={group}>
          <Progress.Root value={value} className="flex flex-col gap-2 px-4 py-3.5">
            <div className="flex items-center justify-between text-sm">
              <Progress.Label className="font-medium text-foreground">Uploading</Progress.Label>
              <Progress.Value className="tabular-nums text-muted-foreground" />
            </div>
            <Progress.Track className="h-1.5 overflow-hidden rounded-full bg-secondary">
              <Progress.Indicator className="h-full rounded-full bg-[var(--brand-solid)] transition-[width] duration-500 ease-[var(--ease-gnome)]" />
            </Progress.Track>
          </Progress.Root>
          <Meter.Root value={78} className="flex flex-col gap-2 px-4 py-3.5">
            <div className="flex items-center justify-between text-sm">
              <Meter.Label className="font-medium text-foreground">Disk usage</Meter.Label>
              <Meter.Value className="tabular-nums text-muted-foreground" />
            </div>
            <Meter.Track className="h-2 overflow-hidden rounded-full bg-secondary">
              <Meter.Indicator className="h-full rounded-full bg-chart-3" />
            </Meter.Track>
          </Meter.Root>
        </div>
        <div className="flex flex-col gap-3">
          <div role="status" className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-[color:var(--brand-text)]" aria-hidden />
            <div>
              <p className="text-sm font-medium text-foreground">Update available</p>
              <p className="mt-0.5 text-sm text-muted-foreground">Inline alerts use semantic tokens, not hard-coded colors.</p>
            </div>
          </div>
          <div>
            <SaveButton />
          </div>
        </div>
      </div>
      <Toast.Portal>
        <Toast.Viewport className="pointer-events-none fixed bottom-4 right-4 z-[60] flex flex-col-reverse items-end gap-2 [&>*]:pointer-events-auto">
          <StoryToastRegion />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
