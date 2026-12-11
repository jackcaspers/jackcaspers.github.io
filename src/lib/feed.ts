// Builds the RSS 2.0 feed (/feed.xml) at build time. Pure, so it can be tested
// with `node --test`; vite.config.ts supplies the posts.
import { absoluteUrl, escapeXml } from './seo.ts'

export type FeedSite = { name: string; url: string; description: string }
export type FeedPost = { slug: string; title: string; date: string; summary: string; tags: string[] }

export const FEED_PATH = '/feed.xml'

/** RFC 822 date for RSS, e.g. "2026-12-10" -> "Thu, 10 Dec 2026 00:00:00 GMT". */
export function rssDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toUTCString()
}

/** RSS 2.0 feed of the given posts, newest first. */
export function buildFeed(site: FeedSite, posts: FeedPost[]): string {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
  const blogUrl = absoluteUrl(site.url, '/blog')
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(site.name)}</title>`,
    `    <link>${escapeXml(blogUrl)}</link>`,
    `    <description>${escapeXml(site.description)}</description>`,
    '    <language>en-us</language>',
    `    <atom:link href="${escapeXml(absoluteUrl(site.url, FEED_PATH))}" rel="self" type="application/rss+xml" />`,
  ]
  if (sorted.length > 0) lines.push(`    <lastBuildDate>${rssDate(sorted[0].date)}</lastBuildDate>`)
  for (const post of sorted) {
    const url = escapeXml(absoluteUrl(site.url, `/blog/${post.slug}`))
    lines.push(
      '    <item>',
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rssDate(post.date)}</pubDate>`,
    )
    if (post.summary) lines.push(`      <description>${escapeXml(post.summary)}</description>`)
    for (const tag of post.tags) lines.push(`      <category>${escapeXml(tag)}</category>`)
    lines.push('    </item>')
  }
  lines.push('  </channel>', '</rss>', '')
  return lines.join('\n')
}
