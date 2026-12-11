import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Blog } from './pages/Blog'
import { Experience } from './pages/Experience'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Projects } from './pages/Projects'

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    // Shown only while a lazy route loads on the very first page view.
    HydrateFallback: () => null,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'experience', element: <Experience /> },
      { path: 'projects', element: <Projects /> },
      { path: 'blog', element: <Blog /> },
      // The post page pulls in the Markdown renderer (react-markdown, remark-gfm,
      // micromark), the largest part of the bundle, so load it only when needed.
      { path: 'blog/:slug', lazy: async () => ({ Component: (await import('./pages/Post')).Post }) },
      { path: '*', element: <NotFound /> },
    ],
  },
]
