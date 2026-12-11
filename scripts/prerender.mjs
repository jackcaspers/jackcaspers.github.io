// Writes a static HTML file for every route after `vite build`, so crawlers
// and link previews get real content and per-page meta tags, and GitHub Pages
// answers /about with 200 instead of a 404 fallback. Run by `npm run build`.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const ssrDir = resolve(root, 'dist-ssr')

const { render, paths, htmlFilesFor, injectPage, NOT_FOUND_PATH } = await import(
  pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
)
const template = readFileSync(resolve(dist, 'index.html'), 'utf8')

function write(file, html) {
  const out = resolve(dist, file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}

const pages = [...paths.map((path) => [path, htmlFilesFor(path, paths)]), [NOT_FOUND_PATH, ['404.html']]]
for (const [path, files] of pages) {
  const { html, meta } = await render(path)
  const page = injectPage(template, html, meta, path)
  for (const file of files) write(file, page)
  console.log(`prerendered ${path.padEnd(40)} -> ${files.join(', ')}`)
}

rmSync(ssrDir, { recursive: true, force: true })
