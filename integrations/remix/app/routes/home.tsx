import { useEffect, useState } from "react";
import { Button } from "gnome-ui/button";
import { Dialog } from "gnome-ui/dialog";
import { Switch } from "gnome-ui/switch";

import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "gnome-ui + React Router" },
    { name: "description", content: "gnome-ui components rendered with React Router framework mode (SSR)." },
  ];
}

// Components are headless: Tailwind classes use the tokens defined in app/app.css.
const btn =
  "inline-flex h-9 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium leading-none transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";
const btnPrimary = `${btn} bg-primary text-primary-foreground hover:brightness-95`;
const btnOutline = `${btn} border border-border bg-card text-foreground hover:bg-accent`;

export default function Home() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col gap-6 p-8">
      <h1 className="text-2xl font-bold tracking-tight">gnome-ui + React Router</h1>

      <div className="flex flex-wrap items-center gap-3">
        <Button className={btnPrimary}>Primary</Button>
        <Button className={btnOutline}>Outline</Button>
      </div>

      <label className="flex items-center gap-3 text-sm">
        <Switch.Root
          checked={dark}
          onCheckedChange={setDark}
          className="relative inline-flex h-6 w-11 items-center rounded-full bg-muted transition-colors data-[checked]:bg-primary focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Switch.Thumb className="block size-5 translate-x-0.5 rounded-full bg-white shadow transition-transform data-[checked]:translate-x-[22px]" />
        </Switch.Root>
        Dark mode
      </label>

      <Dialog.Root>
        <Dialog.Trigger className={btnOutline}>Open dialog</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 bg-black/40 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 w-[400px] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-5 shadow-xl outline-none">
            <Dialog.Title className="text-base font-semibold text-foreground">Server-rendered app</Dialog.Title>
            <Dialog.Description className="mt-1 text-sm text-muted-foreground">
              This page is rendered on the server by React Router and hydrated on the client.
            </Dialog.Description>
            <div className="mt-5 flex justify-end">
              <Dialog.Close className={btnPrimary}>Close</Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}
