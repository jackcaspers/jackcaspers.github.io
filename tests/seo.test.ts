import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { absoluteUrl, buildRobots, buildSitemap } from '../src/lib/seo.ts'

const SITE = 'https://example.dev'

describe('absoluteUrl', () => {
  test('joins the site URL and path with one slash', () => {
    assert.equal(absoluteUrl(SITE, '/about'), 'https://example.dev/about')
    assert.equal(absoluteUrl(`${SITE}/`, 'about'), 'https://example.dev/about')
    assert.equal(absoluteUrl(`${SITE}/`, '/blog/a-post'), 'https://example.dev/blog/a-post')
  })

  test('the home page keeps its trailing slash', () => {
    assert.equal(absoluteUrl(SITE, '/'), 'https://example.dev/')
    assert.equal(absoluteUrl(SITE, ''), 'https://example.dev/')
  })
})

describe('buildSitemap', () => {
  test('lists each path once as an absolute URL', () => {
    const xml = buildSitemap(SITE, ['/', '/about', '/about', '/blog/a-post'])
    assert.equal(
      xml,
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        '  <url><loc>https://example.dev/</loc></url>\n' +
        '  <url><loc>https://example.dev/about</loc></url>\n' +
        '  <url><loc>https://example.dev/blog/a-post</loc></url>\n' +
        '</urlset>\n',
    )
  })

  test('escapes XML special characters', () => {
    assert.match(buildSitemap(SITE, ['/a&b']), /<loc>https:\/\/example\.dev\/a&amp;b<\/loc>/)
  })
})

describe('buildRobots', () => {
  test('allows all crawlers and points at the sitemap', () => {
    assert.equal(
      buildRobots(`${SITE}/`),
      'User-agent: *\nAllow: /\n\nSitemap: https://example.dev/sitemap.xml\n',
    )
  })
})
