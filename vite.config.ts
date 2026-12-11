import { copyFileSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { site } from './src/data/site.ts'
import { isDraft, parseFrontMatter, slugFromPath } from './src/lib/frontMatter.ts'
import { buildRobots, buildSitemap } from './src/lib/seo.ts'

const POSTS_DIR = resolve(import.meta.dirname, 'src/content/posts')
const PAGES = ['/', '/about', '/experience', '/projects', '/blog']

// GitHub Pages serves 404.html for any unknown path. Making it a copy of
// index.html lets the React router handle deep links like /blog/some-post.
function spaFallback(): Plugin {
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    closeBundle() {
      const dist = resolve(import.meta.dirname, 'dist')
      copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
    },
  }
}

/** Paths of published (non-draft) posts, e.g. "/blog/my-post". */
function publishedPostPaths(): string[] {
  return readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .reverse()
    .filter((file) => !isDraft(parseFrontMatter(readFileSync(resolve(POSTS_DIR, file), 'utf8')).data))
    .map((file) => `/blog/${slugFromPath(file)}`)
}

// Fills %SITE_URL% in index.html, and writes sitemap.xml and robots.txt into
// the build, so the site's address is defined once (in src/data/site.ts).
function seoFiles(): Plugin {
  return {
    name: 'seo-files',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', site.url),
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: buildSitemap(site.url, [...PAGES, ...publishedPostPaths()]),
      })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobots(site.url) })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoFiles(), spaFallback()],
})
