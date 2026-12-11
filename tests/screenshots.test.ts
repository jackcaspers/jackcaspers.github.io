import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, test } from 'node:test'
import { STATIC_PAGES } from '../src/lib/seo.ts'
import { routesFrom, screenshotFile, VIEWPORTS } from '../src/lib/screenshots.ts'

const [phone, desktop] = VIEWPORTS

describe('routesFrom', () => {
  test('defaults to every static page', () => {
    assert.deepEqual(routesFrom([]), STATIC_PAGES)
  })

  test('normalizes and de-duplicates the given routes', () => {
    assert.deepEqual(routesFrom(['about', '/about/', '/blog?tag=go', '/']), ['/about', '/blog', '/'])
  })
})

describe('screenshotFile', () => {
  test('names files by route, viewport and scheme', () => {
    assert.equal(screenshotFile('/', phone, 'light'), 'home.phone.light.png')
    assert.equal(screenshotFile('/about', desktop, 'dark'), 'about.desktop.dark.png')
    assert.equal(screenshotFile('/blog/a-post', phone, 'dark'), 'blog-a-post.phone.dark.png')
  })

  test('every route, viewport and scheme gets its own file', () => {
    const files = STATIC_PAGES.flatMap((r) =>
      VIEWPORTS.flatMap((v) => (['light', 'dark'] as const).map((s) => screenshotFile(r, v, s))),
    )
    assert.equal(new Set(files).size, files.length)
  })
})

describe('Playwright versions', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  const imageIn = (file: string) => {
    const text = readFileSync(new URL(file, import.meta.url), 'utf8')
    const image = text.match(/mcr\.microsoft\.com\/playwright:v([\d.]+)-[\w-]+@sha256:[0-9a-f]{64}/)
    assert.ok(image, `pinned Playwright image not found in ${file}`)
    return image
  }

  test('the Docker image matches playwright-core in package.json', () => {
    assert.equal(imageIn('../scripts/screenshots.sh')[1], pkg.devDependencies['playwright-core'])
  })

  test('CI uses the same image as the local script', () => {
    assert.equal(imageIn('../.github/workflows/ci.yml')[0], imageIn('../scripts/screenshots.sh')[0])
  })
})
