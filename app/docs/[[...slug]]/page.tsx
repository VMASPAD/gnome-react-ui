import { getPageImage, source } from '@/lib/source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { notFound, permanentRedirect } from 'next/navigation';
import { getMDXComponents } from '@/mdx-components';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { LLMCopyButton, ViewOptions } from '@/components/ai/page-actions';
import { gitConfig } from '@/lib/layout.shared';
import { JsonLd } from '@/components/site/json-ld';
import { SITE_NAME, SITE_URL, absoluteUrl, contentLastModified } from '@/lib/site-config';

/** Case-insensitive lookup so /docs/components/button redirects to /docs/components/Button (one canonical URL). */
function findCanonicalUrl(slug: string[] | undefined): string | null {
  if (!slug || slug.length === 0) return null;
  const wanted = `/docs/${slug.join('/')}`.toLowerCase();
  const match = source.getPages().find((p) => p.url.toLowerCase() === wanted);
  return match ? match.url : null;
}

function breadcrumbName(segment: string) {
  const label = segment.replace(/[-_]/g, ' ');
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) {
    const canonical = findCanonicalUrl(params.slug);
    if (canonical) permanentRedirect(canonical);
    notFound();
  }

  const MDX = page.data.body;
  const pageUrl = absoluteUrl(page.url);
  const modified = contentLastModified(page.path).toISOString();

  const crumbs = [
    { name: 'Home', item: absoluteUrl('/') },
    { name: 'Documentation', item: absoluteUrl('/docs') },
    ...page.slugs.map((segment, i) => ({
      name: i === page.slugs.length - 1 ? page.data.title : breadcrumbName(segment),
      item: absoluteUrl(`/docs/${page.slugs.slice(0, i + 1).join('/')}`),
    })),
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: page.data.title,
      description: page.data.description,
      url: pageUrl,
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      image: absoluteUrl(getPageImage(page).url),
      inLanguage: 'en',
      dateModified: modified,
      author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: absoluteUrl('/icon.svg') } },
      isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
    },
  ];

  return (
    <DocsPage toc={page.data.toc} className="gnome-docs-page">
      <JsonLd data={jsonLd} id="ld-docs" />
      <DocsTitle className="tracking-tight">{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0 text-base text-muted-foreground">{page.data.description}</DocsDescription>
      <div className="gnome-docs-actions mt-3 mb-6 flex flex-row gap-2 items-center">
        <LLMCopyButton markdownUrl={`${page.url}.mdx`} />
        <ViewOptions
          markdownUrl={`${page.url}.mdx`}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${page.path}`}
        />
      </div>
      <DocsBody className="gnome-docs-body w-full max-w-none">
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) {
    // Unknown (or wrong-case) URL: never index it.
    return { title: 'Page not found', robots: { index: false, follow: true } };
  }

  const image = getPageImage(page);
  const isIndex = page.slugs.length === 0;
  const title = isIndex ? 'Documentation' : page.data.title;
  const description = page.data.description ?? undefined;

  return {
    title,
    description,
    alternates: { canonical: page.url },
    openGraph: {
      type: 'article',
      url: page.url,
      siteName: SITE_NAME,
      title: `${title} · ${SITE_NAME}`,
      description,
      images: [{ url: image.url, width: 1200, height: 630, alt: `${title}: ${SITE_NAME} documentation` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ${SITE_NAME}`,
      description,
      images: [image.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  };
}
