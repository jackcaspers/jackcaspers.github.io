// Server entry for the build-time prerender (scripts/prerender.mjs). Renders
// any route to HTML with a memory router, collecting what <PageMeta> reports.
// Build-only module, never hot-reloaded, so the fast-refresh rule doesn't apply.
/* oxlint-disable react/only-export-components */
import { renderToString } from 'react-dom/server'
import { createMemoryRouter, type DataRouter, RouterProvider } from 'react-router'
import { MetaContext } from './components/metaContext'
import { posts } from './lib/posts'
import type { HeadMeta } from './lib/prerender'
import { STATIC_PAGES } from './lib/seo'
import { routes } from './router'

export { htmlFilesFor, injectPage, NOT_FOUND_PATH } from './lib/prerender'

/** Every route to prerender. Drafts are excluded (this is a production build). */
export const paths: string[] = [...STATIC_PAGES, ...posts.map((post) => `/blog/${post.slug}`)]

function initialized(router: DataRouter): Promise<void> {
  if (router.state.initialized) return Promise.resolve()
  return new Promise((done) => {
    const stop = router.subscribe((state) => {
      if (!state.initialized) return
      stop()
      done()
    })
  })
}

export async function render(path: string): Promise<{ html: string; meta: HeadMeta }> {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  await initialized(router) // wait for lazy routes such as the post page
  let meta: HeadMeta | undefined
  const html = renderToString(
    <MetaContext value={(m) => (meta = m)}>
      <RouterProvider router={router} />
    </MetaContext>,
  )
  router.dispose()
  if (!meta) throw new Error(`prerender: ${path} rendered no <PageMeta>`)
  return { html, meta }
}
