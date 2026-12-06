import './landing.css';
import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { GNOME_UI_VERSION, REPO_URL } from '@/lib/site-config';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-root flex min-h-screen flex-col">
      <SiteHeader repoUrl={REPO_URL} version={GNOME_UI_VERSION} />
      <main id="main-content" className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
