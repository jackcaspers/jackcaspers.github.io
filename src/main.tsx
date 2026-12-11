import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, matchRoutes, type RouteObject, RouterProvider } from 'react-router'
import { shouldHydrate } from './lib/hydrate'
import { routes } from './router'
import './styles/global.css'

const container = document.getElementById('root')!

if (shouldHydrate(container.dataset.prerendered, window.location)) {
  // The prerendered HTML already contains lazy routes (the post page), so load
  // their code first; otherwise the first client render would be empty and
  // wouldn't match the HTML.
  loadLazyRoutes(routes).then(
    () =>
      hydrateRoot(container, app(), {
        // Make hydration mismatches visible (the screenshot smoke test fails on
        // console errors) instead of being silently patched over.
        onRecoverableError: (error) => console.error('Hydration error:', error),
      }),
    (error) => {
      // A route's code failed to load (e.g. a flaky network). Fall back to a
      // normal render, which lets the router retry or show its error page.
      console.error('Could not load the route before hydrating:', error)
      createRoot(container).render(app())
    },
  )
} else {
  createRoot(container).render(app())
}

function app() {
  return (
    <StrictMode>
      <RouterProvider router={createBrowserRouter(routes)} />
    </StrictMode>
  )
}

async function loadLazyRoutes(routeList: RouteObject[]) {
  const matches = matchRoutes(routeList, window.location) ?? []
  await Promise.all(
    matches.map(async ({ route }) => {
      if (typeof route.lazy !== 'function') return
      Object.assign(route, { ...(await route.lazy()), lazy: undefined })
    }),
  )
}
