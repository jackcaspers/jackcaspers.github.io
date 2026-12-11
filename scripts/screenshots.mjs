// Takes light- and dark-mode screenshots of the built site at phone and
// desktop widths. Run it through scripts/screenshots.sh, which provides the
// headless browser in Docker:
//
//   ./scripts/node.sh npm run build
//   ./scripts/screenshots.sh                 # every static page
//   ./scripts/screenshots.sh /about /blog    # chosen routes
//
// Files go to screenshots/ (git-ignored). The run fails if a page logs a
// JavaScript error or a request fails, so it doubles as a smoke test.
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import { routesFrom, SCHEMES, screenshotFile, VIEWPORTS } from '../src/lib/screenshots.ts'

const root = resolve(import.meta.dirname, '..')
const outDir = resolve(root, 'screenshots')

if (!existsSync(resolve(root, 'dist/index.html'))) {
  console.error('dist/ is missing: run `./scripts/node.sh npm run build` first.')
  process.exit(1)
}

const routes = routesFrom(process.argv.slice(2))
rmSync(outDir, { recursive: true, force: true })
mkdirSync(outDir)

const server = await preview({ root, logLevel: 'warn', preview: { host: '127.0.0.1', port: 4173, strictPort: true } })
const base = server.resolvedUrls.local[0]
const browser = await chromium.launch()
const problems = []

try {
  for (const viewport of VIEWPORTS) {
    for (const scheme of SCHEMES) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: viewport.scale,
        isMobile: viewport.name === 'phone',
        hasTouch: viewport.name === 'phone',
        colorScheme: scheme,
        reducedMotion: 'reduce',
      })
      const page = await context.newPage()
      page.on('pageerror', (error) => problems.push(`${page.url()}: ${error.message}`))
      page.on('console', (msg) => {
        if (msg.type() === 'error') problems.push(`${page.url()}: console error: ${msg.text()}`)
      })
      page.on('requestfailed', (req) => problems.push(`${page.url()}: request failed: ${req.url()}`))

      for (const route of routes) {
        const response = await page.goto(new URL(route, base).href, { waitUntil: 'networkidle' })
        if (!response?.ok()) problems.push(`${route}: HTTP ${response?.status()}`)
        const file = screenshotFile(route, viewport, scheme)
        await page.screenshot({ path: resolve(outDir, file), fullPage: true })
        console.log(`saved screenshots/${file}`)
      }
      await context.close()
    }
  }
} finally {
  await browser.close()
  await server.close()
}

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join('\n')}`)
  process.exit(1)
}
