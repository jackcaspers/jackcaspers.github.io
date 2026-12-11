// Decides whether the browser can hydrate the prerendered HTML or must
// render from scratch. Hydrating reuses the HTML that's already on screen, so
// the page becomes interactive sooner, but it only works if the browser
// renders exactly what the build rendered.
import { NOT_FOUND_PATH } from './prerender.ts'

/**
 * True when the HTML in #root was prerendered for this exact URL.
 *
 * - No marker: the dev server, or a plain `vite build` (empty #root).
 * - 404.html is served for every unknown URL, but was rendered for /404, so
 *   things like the active nav link wouldn't match.
 * - A query string (e.g. /blog?tag=go) changes what the page shows, but the
 *   HTML was rendered without one.
 */
export function shouldHydrate(
  prerenderedPath: string | undefined,
  location: { pathname: string; search: string },
): boolean {
  if (!prerenderedPath || prerenderedPath === NOT_FOUND_PATH) return false
  if (location.search !== '') return false
  return normalizePath(location.pathname) === prerenderedPath
}

/** "/about/" -> "/about", "" -> "/". GitHub Pages may add a trailing slash. */
function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}
