import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, test } from 'node:test'
import { escapeHtml, htmlFilesFor, injectPage } from '../src/lib/prerender.ts'

// The real template, so a change to index.html that breaks the prerender fails here.
const template = readFileSync(new URL('../index.html', import.meta.url), 'utf8')

describe('htmlFilesFor', () => {
  const paths = ['/', '/about', '/blog', '/blog/a-post']

  test('the home page is index.html', () => {
    assert.deepEqual(htmlFilesFor('/', paths), ['index.html'])
  })

  test('other routes are <path>.html', () => {
    assert.deepEqual(htmlFilesFor('/about', paths), ['about.html'])
    assert.deepEqual(htmlFilesFor('/blog/a-post', paths), ['blog/a-post.html'])
  })

  test('a route with child routes also gets <path>/index.html', () => {
    assert.deepEqual(htmlFilesFor('/blog', paths), ['blog.html', 'blog/index.html'])
    assert.deepEqual(htmlFilesFor('/blog', ['/', '/blog']), ['blog.html'])
  })
})

describe('escapeHtml', () => {
  test('escapes &, <, > and double quotes', () => {
    assert.equal(escapeHtml(`a & <b> "c" 'd'`), `a &amp; &lt;b&gt; &quot;c&quot; 'd'`)
  })
})

describe('injectPage', () => {
  const meta = {
    title: 'About · Jane',
    description: 'A "quoted" <description>',
    url: 'https://example.dev/about',
  }

  test('puts the app HTML inside #root', () => {
    const html = injectPage(template, '<h1>Hi</h1>', meta)
    assert.match(html, /<div id="root"><h1>Hi<\/h1><\/div>/)
  })

  test('sets the title, description and Open Graph text, escaped, exactly once', () => {
    const html = injectPage(template, '', meta)
    const desc = 'A &quot;quoted&quot; &lt;description&gt;'
    assert.match(html, /<title>About · Jane<\/title>/)
    assert.ok(html.includes(`<meta name="description" content="${desc}" />`))
    assert.ok(html.includes('<meta property="og:title" content="About · Jane" />'))
    assert.ok(html.includes(`<meta property="og:description" content="${desc}" />`))
    assert.ok(html.includes('<meta property="og:url" content="https://example.dev/about" />'))
    for (const tag of ['<title>', 'name="description"', 'property="og:title"', 'property="og:description"', 'property="og:url"']) {
      assert.equal(html.split(tag).length - 1, 1, tag)
    }
  })

  test('adds a canonical link when the page has a URL', () => {
    const html = injectPage(template, '', meta)
    assert.match(html, /<link rel="canonical" href="https:\/\/example\.dev\/about" \/>\s*<\/head>/)
    assert.doesNotMatch(html, /name="robots"/)
  })

  test('a noindex page gets a robots tag and no canonical link', () => {
    const html = injectPage(template, '', { title: 'Not found', description: 'Gone', noindex: true })
    assert.match(html, /<meta name="robots" content="noindex" \/>\s*<\/head>/)
    assert.doesNotMatch(html, /rel="canonical"/)
  })

  test('records the rendered path on #root when given', () => {
    assert.match(injectPage(template, '<h1>Hi</h1>', meta, '/about'), /<div id="root" data-prerendered="\/about"><h1>Hi<\/h1><\/div>/)
    assert.match(injectPage(template, '', meta), /<div id="root"><\/div>/)
  })

  test('$ patterns in content are inserted literally', () => {
    const html = injectPage(template, "<p>$& $1 $'</p>", { ...meta, title: "Cost: $1 $'" })
    assert.ok(html.includes("<p>$& $1 $'</p>"))
    assert.ok(html.includes("<title>Cost: $1 $'</title>"))
  })

  test('fails loudly if the template lacks a tag it needs', () => {
    assert.throws(() => injectPage('<html><head></head><body></body></html>', '', meta), /no <title>/)
    assert.throws(() => injectPage(template.replace('<div id="root"></div>', ''), '', meta), /<div id="root">/)
  })
})
