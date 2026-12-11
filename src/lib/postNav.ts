// Pure helpers for browsing posts: tag lists, tag filtering and prev/next.
// Posts are assumed to be sorted newest first, as `posts` in posts.ts is.

type Tagged = { tags: string[] }

/** Every tag used by any post, with how many posts use it, sorted by name. */
export function tagCounts(posts: Tagged[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of new Set(post.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => a.tag.localeCompare(b.tag))
}

/** Posts with the given tag, in the same order. No tag means all posts. */
export function filterByTag<T extends Tagged>(posts: T[], tag: string | null | undefined): T[] {
  return tag ? posts.filter((post) => post.tags.includes(tag)) : posts
}

/** The posts either side of `slug`: `newer` is the next post, `older` the previous one. */
export function adjacentPosts<T extends { slug: string }>(
  posts: T[],
  slug: string,
): { newer?: T; older?: T } {
  const i = posts.findIndex((post) => post.slug === slug)
  if (i === -1) return {}
  return { newer: posts[i - 1], older: posts[i + 1] }
}

/** Blog index URL, filtered to one tag if given. */
export function tagUrl(tag?: string): string {
  return tag ? `/blog?tag=${encodeURIComponent(tag)}` : '/blog'
}
