import { useEffect, useState } from "react";
import { Button } from "gnome-ui/button";
import { Dialog } from "gnome-ui/dialog";
import { Tabs } from "gnome-ui/tabs";

// Components are headless: all styling comes from Tailwind classes that use the
// semantic tokens (bg-primary, border-border, ...) defined in src/index.css.
const btn =
  "inline-flex h-9 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium leading-none transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";
const btnPrimary = `${btn} bg-primary text-primary-foreground hover:brightness-95 active:brightness-90`;
const btnOutline = `${btn} border border-border bg-card text-foreground hover:bg-accent`;

const tab =
  "relative cursor-pointer px-4 py-2.5 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring data-[active]:text-foreground";

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col gap-8 p-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">gnome-ui + Vite</h1>
        <Button className={btnOutline} onClick={() => setDark((v) => !v)}>
          {dark ? "Light" : "Dark"} mode
        </Button>
      </header>

      <section className="flex flex-wrap items-center gap-3">
        <Button className={btnPrimary}>Primary</Button>
        <Button className={btnOutline}>Outline</Button>
        <Button className={btnOutline} disabled>
          Disabled
        </Button>
      </section>

      <Dialog.Root>
        <Dialog.Trigger className={btnOutline}>Open dialog</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 w-[400px] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-5 shadow-xl outline-none transition-all duration-200 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
            <Dialog.Title className="text-base font-semibold text-foreground">
              Hello from gnome-ui
            </Dialog.Title>
            <Dialog.Description className="mt-1 text-sm text-muted-foreground">
              Focus is trapped here and Escape closes the dialog.
            </Dialog.Description>
            <div className="mt-5 flex justify-end">
              <Dialog.Close className={btnPrimary}>Close</Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      <Tabs.Root defaultValue="overview">
        <Tabs.List className="relative flex border-b border-border">
          <Tabs.Tab value="overview" className={tab}>
            Overview
          </Tabs.Tab>
          <Tabs.Tab value="settings" className={tab}>
            Settings
          </Tabs.Tab>
          <Tabs.Indicator className="absolute bottom-0 h-0.5 rounded-full bg-primary transition-[left,width] duration-200 ease-out" />
        </Tabs.List>
        <Tabs.Panel value="overview" className="p-4 text-sm text-muted-foreground outline-none">
          Overview panel. Use the arrow keys to move between tabs.
        </Tabs.Panel>
        <Tabs.Panel value="settings" className="p-4 text-sm text-muted-foreground outline-none">
          Settings panel.
        </Tabs.Panel>
      </Tabs.Root>
    </main>
  );
}
