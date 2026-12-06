import { docs } from 'fumadocs-mdx:collections/server';
import { type InferPageType, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import type * as PageTree from 'fumadocs-core/page-tree';

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export function getPageImage(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, 'image.webp'];

  return {
    segments,
    url: `/og/docs/${segments.join('/')}`,
  };
}

/** Public origin used for absolute URLs in llms.txt and the Markdown routes. */
export const LLMS_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://gnome-react-ui.vercel.app').replace(/\/+$/, '');

/** Markdown route of a page. The docs index lives at `/docs/index.mdx` (`/docs.mdx` is not rewritten). */
export function getMarkdownPath(page: InferPageType<typeof source>) {
  return page.url === '/docs' ? '/docs/index.mdx' : `${page.url}.mdx`;
}

/**
 * Turns the compiled MDX of a page into plain Markdown that is easy for LLMs to consume:
 * live previews (the code follows them), Callout and Cards are replaced by plain Markdown.
 */
function toPlainMarkdown(markdown: string) {
  return markdown
    .replace(/<ComponentPreview[^>]*>[\s\S]*?<\/ComponentPreview>\s*/g, '')
    .replace(/<Callout\b([^>]*)>([\s\S]*?)<\/Callout>/g, (_match, attrs: string, inner: string) => {
      const title = /title="([^"]*)"/.exec(attrs)?.[1];
      const text = inner.trim().replace(/\n\s*/g, ' ');
      return `> ${title ? `**${title}.** ` : ''}${text}`;
    })
    .replace(/<Cards>\s*([\s\S]*?)\s*<\/Cards>/g, (_match, inner: string) =>
      [...inner.matchAll(/<Card\s+title="([^"]*)"\s+description="([^"]*)"\s+href="([^"]*)"\s*\/>/g)]
        .map((m) => `- [${m[1]}](${m[3]}): ${m[2]}`)
        .join('\n'),
    )
    .replace(/\]\(\/(?!\/)/g, `](${LLMS_SITE_URL}/`)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export async function getLLMText(page: InferPageType<typeof source>) {
  const processed = await page.data.getText('processed');

  return `# ${page.data.title}

URL: ${LLMS_SITE_URL}${page.url}
Markdown: ${LLMS_SITE_URL}${getMarkdownPath(page)}
${page.data.description ? `\n${page.data.description}\n` : ''}
${toPlainMarkdown(processed)}
`;
}

export type DocsSection = { section: string; pages: InferPageType<typeof source>[] };

/**
 * Pages grouped like the sidebar (content/docs/meta.json files): every root separator starts a
 * section, folders stay inside the current section, and the separators of a folder become
 * `<Section>: <Category>` (for example `Components: Forms`).
 * Pages that are missing from the tree are appended to a final `More` section.
 */
export function getDocsSections(): DocsSection[] {
  const byUrl = new Map(source.getPages().map((page) => [page.url, page]));
  const sections: DocsSection[] = [];
  const seen = new Set<string>();

  const add = (target: DocsSection, url: string) => {
    const page = byUrl.get(url);
    if (!page || seen.has(url)) return;
    seen.add(url);
    if (!sections.includes(target)) sections.push(target);
    target.pages.push(page);
  };
  const walk = (nodes: PageTree.Node[], start: DocsSection, nested: boolean) => {
    let current = start;
    for (const node of nodes) {
      if (node.type === 'separator') {
        const label = String(node.name ?? '').trim();
        if (label) current = { section: nested ? `${start.section}: ${label}` : label, pages: [] };
      } else if (node.type === 'page') {
        add(current, node.url);
      } else if (node.type === 'folder') {
        if (node.index) add(current, node.index.url);
        walk(node.children, current, true);
      }
    }
  };

  walk(source.getPageTree().children, { section: 'Docs', pages: [] }, false);
  const rest = source.getPages().filter((page) => !seen.has(page.url));
  if (rest.length) {
    const more: DocsSection = { section: 'More', pages: [] };
    for (const page of rest) add(more, page.url);
  }
  return sections;
}
