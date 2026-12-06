import { LLMS_SITE_URL, getDocsSections, getLLMText } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const pages = getDocsSections().flatMap((group) => group.pages);
  const sections = await Promise.all(pages.map(getLLMText));

  const header = `# gnome-ui: complete documentation

> Every documentation page of ${LLMS_SITE_URL}, concatenated in sidebar order. Index: ${LLMS_SITE_URL}/llms.txt. Component registry: ${LLMS_SITE_URL}/registry.json.

Pages: ${pages.length}. Each page starts with a level-1 heading followed by its URL.`;

  return new Response([header, ...sections].join('\n\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
