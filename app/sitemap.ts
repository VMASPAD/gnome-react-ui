import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { SITE_URL, contentLastModified } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const docs: MetadataRoute.Sitemap = source.getPages().map((page) => {
    const isIndex = page.url === '/docs';
    const isComponent = page.url.startsWith('/docs/components/');
    return {
      url: `${SITE_URL}${page.url}`,
      lastModified: contentLastModified(page.path),
      changeFrequency: isComponent ? 'monthly' : 'weekly',
      priority: isIndex ? 0.9 : isComponent ? 0.7 : 0.8,
    };
  });

  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/themes`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    ...docs,
  ];
}
