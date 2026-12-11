// Pure helpers for the build-time prerender (scripts/prerender.mjs): which
// files each route is written to, and how a page goes into index.html.

/** The head tags a page sets through <PageMeta>. */
export type HeadMeta = {
  title: string
  description: string
  /** Canonical URL. Absent on pages that shouldn't be indexed. */
  url?: string
  noindex?: boolean
}

/** Path that renders the not-found page; written to 404.html. */
export const NOT_FOUND_PATH = '/404'

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }

/** Escapes text for use in HTML content or a double-quoted attribute. */
export function escapeHtml(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ESCAPES[c])
}

/**
 * Output files for a route. GitHub Pages serves /about from about.html, so
 * routes become `<path>.html`. A route that is also a folder of other routes
 * (/blog, with /blog/<slug>) gets `<path>/index.html` too, in case Pages
 * prefers the folder and redirects /blog to /blog/.
 */
export function htmlFilesFor(path: string, allPaths: string[]): string[] {
  if (path === '/') return ['index.html']
  const name = path.replace(/^\/+|\/+$/g, '')
  const isFolder = allPaths.some((p) => p.startsWith(`/${name}/`))
  return isFolder ? [`${name}.html`, `${name}/index.html`] : [`${name}.html`]
}

function replaceOnce(html: string, pattern: RegExp, replacement: string, what: string): string {
  if (!pattern.test(html)) throw new Error(`prerender: index.html has no ${what}`)
  return html.replace(pattern, () => replacement)
}

const metaTag = (attr: 'name' | 'property', key: string) =>
  new RegExp(`<meta\\s+${attr}="${key.replace(/[.:]/g, '\\$&')}"\\s+content="[^"]*"\\s*/>`)

/**
 * Puts a rendered page into the built index.html: the app HTML inside
 * #root, plus the page's title, description, Open Graph text, canonical link
 * and robots tag. Throws if index.html is missing a tag it expects, so a
 * template change can't silently break link previews.
 *
 * `path` is the route the HTML was rendered for. It's recorded on #root as
 * `data-prerendered`, so the browser only hydrates when the URL matches
 * (see src/lib/hydrate.ts).
 */
export function injectPage(template: string, appHtml: string, meta: HeadMeta, path?: string): string {
  const title = escapeHtml(meta.title)
  const description = escapeHtml(meta.description)
  let html = template
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, '<title>')
  html = replaceOnce(html, metaTag('name', 'description'), `<meta name="description" content="${description}" />`, 'description')
  html = replaceOnce(html, metaTag('property', 'og:title'), `<meta property="og:title" content="${title}" />`, 'og:title')
  html = replaceOnce(html, metaTag('property', 'og:description'), `<meta property="og:description" content="${description}" />`, 'og:description')

  const extraHead: string[] = []
  if (meta.url) {
    const url = escapeHtml(meta.url)
    html = replaceOnce(html, metaTag('property', 'og:url'), `<meta property="og:url" content="${url}" />`, 'og:url')
    extraHead.push(`<link rel="canonical" href="${url}" />`)
  }
  if (meta.noindex) extraHead.push('<meta name="robots" content="noindex" />')
  if (extraHead.length > 0) {
    html = replaceOnce(html, /<\/head>/, `  ${extraHead.join('\n    ')}\n  </head>`, '</head>')
  }

  const marker = path === undefined ? '' : ` data-prerendered="${escapeHtml(path)}"`
  return replaceOnce(html, /<div id="root"><\/div>/, `<div id="root"${marker}>${appHtml}</div>`, '<div id="root">')
}
