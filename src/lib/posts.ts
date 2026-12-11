import { type PostSource, readPost } from './frontMatter'

export type Post = PostSource & { readingMinutes: number }

// Every Markdown file in src/content/posts is a post. File names look like
// 2026-12-10-my-post.md; the part after the date becomes the URL slug.
const files = import.meta.glob('../content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function toPost(path: string, raw: string): Post {
  const post = readPost(path, raw)
  const words = post.body.trim().split(/\s+/).length
  return { ...post, readingMinutes: Math.max(1, Math.round(words / 220)) }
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
