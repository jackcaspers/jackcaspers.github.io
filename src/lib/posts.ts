export type Post = {
  slug: string
  title: string
  date: string // YYYY-MM-DD
  summary: string
  tags: string[]
  draft: boolean
  body: string
  readingMinutes: number
}

// Every Markdown file in src/content/posts is a post. File names look like
// 2026-12-10-my-post.md; the part after the date becomes the URL slug.
const files = import.meta.glob('../content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/

/** Minimal front matter parser: `key: value` lines, plus `[a, b]` lists. */
function parseFrontMatter(raw: string): { data: Record<string, string | string[]>; body: string } {
  const match = FRONT_MATTER.exec(raw)
  if (!match) return { data: {}, body: raw }
  const data: Record<string, string | string[]> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const sep = line.indexOf(':')
    if (sep === -1) continue
    const key = line.slice(0, sep).trim()
    const value = line.slice(sep + 1).trim()
    const unquote = (s: string) => s.replace(/^(['"])(.*)\1$/, '$2')
    data[key] =
      value.startsWith('[') && value.endsWith(']')
        ? value.slice(1, -1).split(',').map((s) => unquote(s.trim())).filter(Boolean)
        : unquote(value)
  }
  return { data, body: match[2] }
}

function toPost(path: string, raw: string): Post {
  const file = path.split('/').pop()!.replace(/\.md$/, '')
  const fileDate = file.slice(0, 10)
  const { data, body } = parseFrontMatter(raw)
  const words = body.trim().split(/\s+/).length
  return {
    slug: file.replace(/^\d{4}-\d{2}-\d{2}-/, ''),
    title: String(data.title ?? file),
    date: String(data.date ?? fileDate),
    summary: String(data.summary ?? ''),
    tags: Array.isArray(data.tags) ? data.tags : [],
    draft: data.draft === 'true',
    body,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  }
}

/** Published posts, newest first. Drafts are shown only in the dev server. */
export const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => toPost(path, raw))
  .filter((post) => import.meta.env.DEV || !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
