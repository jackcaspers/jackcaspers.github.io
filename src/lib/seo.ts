// Pure helpers for search engines and link previews. Used by vite.config.ts at
// build time (sitemap.xml, robots.txt) and by the PageMeta component.

/** Routes that aren't blog posts. Used for the sitemap and the prerender. */
export const STATIC_PAGES = ['/', '/about', '/experience', '/projects', '/blog']

/** Absolute URL for a site path, e.g. ("https://x.dev", "/about") -> "https://x.dev/about". */
export function absoluteUrl(siteUrl: string, path: string): string {
  const base = siteUrl.replace(/\/+$/, '')
  if (path === '' || path === '/') return `${base}/`
  return `${base}/${path.replace(/^\/+/, '')}`
}

const XML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
}

export function escapeXml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => XML_ESCAPES[c])
}

/** A sitemaps.org <urlset> listing each path once, in the order given. */
export function buildSitemap(siteUrl: string, paths: string[]): string {
  const urls = [...new Set(paths)]
    .map((path) => `  <url><loc>${escapeXml(absoluteUrl(siteUrl, path))}</loc></url>`)
    .join('\n')
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    `${urls}\n` +
    '</urlset>\n'
  )
}

/** robots.txt that allows everything and points crawlers at the sitemap. */
export function buildRobots(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl(siteUrl, '/sitemap.xml')}\n`
}
