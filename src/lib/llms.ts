// Builds /llms.txt at build time: a short Markdown summary of the site for AI
// tools, in the llmstxt.org format (H1 name, blockquote summary, then H2
// sections of links). Pure, so it can be tested with `node --test`;
// vite.config.ts supplies the site data and published posts.
import { FEED_PATH } from './feed.ts'
import { absoluteUrl } from './seo.ts'

export const LLMS_PATH = '/llms.txt'

export type LlmsSite = {
  name: string
  url: string
  description: string
  resumePdf: string
  links: { github: string; linkedin: string }
}
export type LlmsPost = { slug: string; title: string; date: string; summary: string }
export type LlmsProject = { name: string; summary: string; repo?: string; demo?: string }

/** The site's pages (the same routes as the sitemap's static pages), with a one-line note each. */
export const LLMS_PAGES: { path: string; title: string; note: string }[] = [
  { path: '/', title: 'Home', note: 'overview, featured projects and latest posts' },
  { path: '/about', title: 'About', note: 'background, current work and tools' },
  { path: '/experience', title: 'Experience', note: 'work history, skills and education' },
  { path: '/projects', title: 'Projects', note: 'personal projects, with links to the code' },
  { path: '/blog', title: 'Blog', note: 'posts about software engineering, newest first' },
]

/** Markdown links can't contain a raw "]" in the text or ")" in the URL. */
function link(text: string, url: string): string {
  return `[${text.replace(/[[\]]/g, '\\$&')}](${url.replace(/\)/g, '%29')})`
}

/** One line of text: front matter and data never put newlines in a list item. */
const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim()

/** llms.txt for the site: pages, published posts (newest first), projects and contact links. */
export function buildLlmsTxt(site: LlmsSite, posts: LlmsPost[], projects: LlmsProject[]): string {
  const url = (path: string) => absoluteUrl(site.url, path)
  const lines = [
    `# ${site.name}`,
    '',
    `> ${oneLine(site.description)}`,
    '',
    'Every page below is static HTML. Contact is through GitHub or LinkedIn; the site lists no email address.',
    '',
    '## Pages',
    '',
    ...LLMS_PAGES.map((p) => `- ${link(p.title, url(p.path))}: ${p.note}`),
    `- ${link('Resume (PDF)', url(site.resumePdf))}: the public resume`,
  ]

  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
  if (sorted.length > 0) {
    lines.push('', '## Blog posts', '')
    for (const post of sorted) {
      const note = post.summary ? `: ${oneLine(post.summary)}` : ''
      lines.push(`- ${link(post.title, url(`/blog/${post.slug}`))} (${post.date})${note}`)
    }
  }

  if (projects.length > 0) {
    lines.push('', '## Projects', '')
    for (const project of projects) {
      const extra = [project.repo && link('code', project.repo), project.demo && link('live', project.demo)]
        .filter(Boolean)
        .join(', ')
      lines.push(`- ${project.name}: ${oneLine(project.summary)}${extra ? ` (${extra})` : ''}`)
    }
  }

  lines.push(
    '',
    '## Optional',
    '',
    `- ${link('RSS feed', url(FEED_PATH))}: published posts`,
    `- ${link('GitHub', site.links.github)}: code`,
    `- ${link('LinkedIn', site.links.linkedin)}: contact`,
    '',
  )
  return lines.join('\n')
}
