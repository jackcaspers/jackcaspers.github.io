// Pure helpers for scripts/screenshots.mjs: which routes, sizes and colour
// schemes to capture, and what to call each file. Kept here so they're tested.
import { STATIC_PAGES } from './seo.ts'

export type Viewport = { name: 'phone' | 'desktop'; width: number; height: number; scale: number }
export type Scheme = 'light' | 'dark'

/** Phone is an iPhone-sized 390 px at 2x; desktop is a common laptop width. */
export const VIEWPORTS: readonly Viewport[] = [
  { name: 'phone', width: 390, height: 844, scale: 2 },
  { name: 'desktop', width: 1280, height: 800, scale: 1 },
]

export const SCHEMES: readonly Scheme[] = ['light', 'dark']

/** Routes to capture: the ones given on the command line, or every static page. */
export function routesFrom(args: readonly string[]): string[] {
  const routes = args.length > 0 ? args : STATIC_PAGES
  return [...new Set(routes.map(normalizeRoute))]
}

function normalizeRoute(route: string): string {
  const path = new URL(route, 'http://x').pathname
  const trimmed = path.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

/** File name for one capture, e.g. ("/blog/a-post", phone, dark) -> "blog-a-post.phone.dark.png". */
export function screenshotFile(route: string, viewport: Viewport, scheme: Scheme): string {
  const slug = route === '/' ? 'home' : route.replace(/^\/+/, '').replace(/[^a-zA-Z0-9-]+/g, '-')
  return `${slug}.${viewport.name}.${scheme}.png`
}
