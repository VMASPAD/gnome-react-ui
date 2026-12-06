import { LLMS_SITE_URL, getDocsSections, getMarkdownPath, source } from '@/lib/source';

export const revalidate = false;

type Page = ReturnType<typeof source.getPages>[number];

const REPO_URL = 'https://github.com/VMASPAD/gnome-react-ui';

export async function GET() {
  const link = (page: Page) =>
    `- [${page.data.title}](${LLMS_SITE_URL}${getMarkdownPath(page)}): ${page.data.description ?? ''}`.trimEnd();

  const lines: string[] = [
    '# gnome-ui',
    '',
    '> gnome-ui is an open-source React component library with GNOME and Ubuntu Orange design tokens. The components are headless and accessible (derived from Base UI), distributed as the npm package `gnome-ui` with one entry point per component, and styled with Tailwind CSS v4 and CSS variables.',
    '',
    '- Install: `npm i gnome-ui` (peer dependencies: react and react-dom 19 or newer).',
    "- Import each component from its own entry point: `import { Button } from 'gnome-ui/button'`. Compound components expose parts as a namespace (`Dialog.Root`, `Dialog.Trigger`, `Dialog.Popup`).",
    '- Components are headless: style them with `className` and the semantic tokens (`bg-primary`, `text-foreground`, `border-border`). Dark mode uses the `dark` class; accent themes use `data-theme` on `<html>`.',
    '- Native support is React only (Next.js, Vite, Remix v2 / React Router v7). Vue, Svelte and Angular have reference CSS-based components, Flutter has a theme file; none of them reuse Base UI behavior.',
    '- Every documentation page is available as Markdown by appending `.mdx` to its URL (links below).',
    '',
  ];

  for (const group of getDocsSections()) {
    lines.push(`## ${group.section}`, '', ...group.pages.map(link), '');
  }

  lines.push(
    '## Machine-readable resources',
    '',
    `- [Component registry](${LLMS_SITE_URL}/registry.json): JSON index of every component with import statement, parts, dependencies, accessibility and keyboard notes.`,
    `- [Full documentation](${LLMS_SITE_URL}/llms-full.txt): every page concatenated in one Markdown file.`,
    `- [AGENTS.md](${REPO_URL}/blob/main/AGENTS.md): repository guide for coding agents (layout, commands, conventions, how to add a component).`,
    `- [gnome-ui.css](${LLMS_SITE_URL}/gnome-ui.css): framework-free design tokens and \`gnome-*\` component classes.`,
    `- [gnome_theme.dart](${LLMS_SITE_URL}/gnome_theme.dart): Flutter Material 3 theme.`,
    '',
    '## Optional',
    '',
    `- [GitHub repository](${REPO_URL}): source code, issues and the \`integrations/\` examples.`,
    '- [npm package](https://www.npmjs.com/package/gnome-ui): published releases of `gnome-ui`.',
    `- [Theme gallery](${LLMS_SITE_URL}/themes): the 15 accent themes in light and dark.`,
    `- [Sitemap](${LLMS_SITE_URL}/sitemap.xml): all public URLs.`,
    '',
  );

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
