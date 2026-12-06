import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import type { Metadata, Viewport } from 'next';
import { Ubuntu, Ubuntu_Mono } from 'next/font/google';
import { SkipLink } from '@/components/site/skip-link';
import { REPO_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site-config';

const ubuntu = Ubuntu({
  variable: '--font-ubuntu',
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
});

const ubuntuMono = Ubuntu_Mono({
  variable: '--font-ubuntu-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#140c14' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: 'gnome-ui: GNOME-style React components built on Base UI',
    template: '%s · gnome-ui',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'gnome-ui',
    'React component library',
    'GNOME',
    'Ubuntu',
    'Base UI',
    'design system',
    'Tailwind CSS',
    'TypeScript',
    'accessible components',
    'design tokens',
    'dark mode',
  ],
  authors: [{ name: 'gnome-ui contributors', url: REPO_URL }],
  creator: 'gnome-ui contributors',
  publisher: 'gnome-ui',
  category: 'technology',
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: './' },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
    url: '/',
    title: 'gnome-ui: GNOME-style React components built on Base UI',
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'gnome-ui: GNOME-style React components built on Base UI',
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${ubuntu.variable} ${ubuntuMono.variable}`} suppressHydrationWarning>
      <body className="gnome-shell font-sans text-foreground min-h-screen flex flex-col antialiased">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important}`}</style>
        </noscript>
        <SkipLink />
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
