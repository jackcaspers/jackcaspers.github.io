import { copyFileSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { projects } from './src/data/projects.ts'
import { site } from './src/data/site.ts'
import { FEED_PATH, buildFeed } from './src/lib/feed.ts'
import { type PostSource, readPost } from './src/lib/frontMatter.ts'
import { LLMS_PATH, buildLlmsTxt } from './src/lib/llms.ts'
import { buildRobots, buildSitemap, STATIC_PAGES } from './src/lib/seo.ts'

const POSTS_DIR = resolve(import.meta.dirname, 'src/content/posts')

// GitHub Pages serves 404.html for any unknown path. Making it a copy of
// index.html lets the React router handle deep links like /blog/some-post.
// `npm run build` then prerenders every route and replaces 404.html with the
// real not-found page; this copy is the fallback for a plain `vite build`.
function spaFallback(): Plugin {
  return {
    name: 'spa-404-fallback',
    apply: (_, env) => env.command === 'build' && !env.isSsrBuild,
    closeBundle() {
      const dist = resolve(import.meta.dirname, 'dist')
      copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
    },
  }
}

/** Published (non-draft) posts, newest first. Drafts never reach the sitemap or feed. */
function publishedPosts(): PostSource[] {
  return readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => readPost(file, readFileSync(resolve(POSTS_DIR, file), 'utf8')))
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date))
}

/** Generated files, keyed by output path. Built on demand so the dev server sees edits. */
function generatedFiles(): Record<string, string> {
  const posts = publishedPosts()
  return {
    'sitemap.xml': buildSitemap(site.url, [...STATIC_PAGES, ...posts.map((p) => `/blog/${p.slug}`)]),
    'robots.txt': buildRobots(site.url),
    [FEED_PATH.slice(1)]: buildFeed(site, posts),
    [LLMS_PATH.slice(1)]: buildLlmsTxt(site, posts, projects),
  }
}

const GENERATED_NAMES = new Set([
  'sitemap.xml',
  'robots.txt',
  FEED_PATH.slice(1),
  LLMS_PATH.slice(1),
])

const CONTENT_TYPES: Record<string, string> = {
  xml: 'application/xml; charset=utf-8',
  txt: 'text/plain; charset=utf-8',
}

// Fills %SITE_URL% in index.html, and writes sitemap.xml, robots.txt, the RSS
// feed and llms.txt into the build (and serves them from the dev server), so
// the site's address is defined once, in src/data/site.ts.
function seoFiles(): Plugin {
  return {
    name: 'seo-files',
    apply: (_, env) => !env.isSsrBuild, // the client build already writes these
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', site.url),
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = req.url?.split('?')[0].slice(1) ?? ''
        if (!GENERATED_NAMES.has(name)) return next()
        res.setHeader('Content-Type', CONTENT_TYPES[name.split('.').pop()!])
        res.end(generatedFiles()[name])
      })
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(generatedFiles())) {
        this.emitFile({ type: 'asset', fileName, source })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoFiles(), spaFallback()],
  // The footer's copyright year, fixed at build time so the prerendered HTML
  // and the browser render agree (hydration needs them identical).
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
})
