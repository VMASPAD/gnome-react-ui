import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Palette, Search } from 'lucide-react';
import { LogoMark } from '@/components/site/logo';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you were looking for does not exist.',
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

const LINKS = [
  { href: '/docs', label: 'Documentation', text: 'Start with the overview and install guide.', icon: BookOpen },
  { href: '/docs/components/Button', label: 'Components', text: 'Browse every component with live demos.', icon: Search },
  { href: '/themes', label: 'Theme playground', text: 'Try the theme presets live.', icon: Palette },
];

export default function NotFound() {
  return (
    <main id="main-content" className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
      <LogoMark size={56} />
      <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Error 404</p>
      <h1 className="mt-3 text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
        That address does not exist or has moved. Try one of these instead.
      </p>
      <ul className="mt-10 grid w-full gap-3 text-left">
        {LINKS.map(({ href, label, text, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 outline-none transition-[transform,border-color] duration-200 ease-[var(--ease-gnome)] hover:-translate-y-0.5 hover:border-[var(--hairline-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-foreground">{label}</span>
                <span className="block text-sm text-muted-foreground">{text}</span>
              </span>
              <ArrowRight className="size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/" className="mt-8 text-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        Back to the home page
      </Link>
    </main>
  );
}
