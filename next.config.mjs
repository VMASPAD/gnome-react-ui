import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

/** @type {import('next').NextConfig} */
const config = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  serverExternalPackages: ['@takumi-rs/image-response'],
  turbopack: {
    root: projectRoot,
  },
  async rewrites() {
    return [
      {
        source: '/docs/:path*.mdx',
        destination: '/llms.mdx/docs/:path*',
      },
      // `/docs.mdx` (markdown of the docs home) has no `/docs/` segment, so the rule above misses it.
      {
        source: '/docs.mdx',
        destination: '/llms.mdx/docs',
      },
    ];
  },
  async redirects() {
    return [
      // RTL moved out of `components/` (it is not a component). Different destination path -> no loop.
      { source: '/docs/components/RTL', destination: '/docs/rtl', permanent: true },
      { source: '/docs/components/RTL.mdx', destination: '/docs/rtl.mdx', permanent: true },
    ];
  },
  // NOTE: lowercase component URLs (/docs/components/button -> /docs/components/Button) are NOT
  // handled with `redirects()` because Next matches redirect sources case-insensitively, which would
  // redirect /docs/components/Button to itself (loop). The docs page does the case-insensitive
  // lookup and issues a permanent redirect instead (app/docs/[[...slug]]/page.tsx).
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        source: '/:file(.*\\.(?:svg|png|jpg|jpeg|webp|avif|ico|woff2))',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
      {
        source: '/og/docs/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800' }],
      },
      {
        source: '/(llms.txt|llms-full.txt)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' }],
      },
    ];
  },
};

export default withMDX(config);
