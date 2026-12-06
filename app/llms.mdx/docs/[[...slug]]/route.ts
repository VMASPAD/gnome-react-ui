import { getLLMText, source } from '@/lib/source';
import { notFound } from 'next/navigation';

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<'/llms.mdx/docs/[[...slug]]'>) {
  const { slug } = await params;
  // `/docs/index.mdx` is the Markdown of the docs home (`/docs`)
  const slugs = slug?.length === 1 && slug[0] === 'index' ? [] : slug;
  const page = source.getPage(slugs);
  if (!page) notFound();

  return new Response(await getLLMText(page), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}

export function generateStaticParams() {
  return [...source.generateParams(), { slug: ['index'] }];
}
