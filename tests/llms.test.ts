import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { buildLlmsTxt, LLMS_PAGES, type LlmsPost, type LlmsSite } from '../src/lib/llms.ts'
import { STATIC_PAGES } from '../src/lib/seo.ts'

const SITE: LlmsSite = {
  name: 'Jane Doe',
  url: 'https://example.dev',
  description: 'Jane builds\nthings.',
  resumePdf: '/resume.pdf',
  links: { github: 'https://github.com/jane', linkedin: 'https://www.linkedin.com/in/jane/' },
}

const post = (over: Partial<LlmsPost>): LlmsPost => ({
  slug: 'a-post',
  title: 'A post',
  date: '2026-12-10',
  summary: '',
  ...over,
})

describe('buildLlmsTxt', () => {
  test('starts with the name as H1 and the description as a one-line blockquote', () => {
    const txt = buildLlmsTxt(SITE, [], [])
    assert.ok(txt.startsWith('# Jane Doe\n\n> Jane builds things.\n\n'))
    assert.match(txt, /no email address/)
    assert.ok(txt.endsWith('\n'))
  })

  test('links every page and the resume with absolute URLs', () => {
    const txt = buildLlmsTxt(SITE, [], [])
    assert.match(txt, /^- \[Home\]\(https:\/\/example\.dev\/\): /m)
    assert.match(txt, /^- \[Experience\]\(https:\/\/example\.dev\/experience\): /m)
    assert.match(txt, /^- \[Resume \(PDF\)\]\(https:\/\/example\.dev\/resume\.pdf\): /m)
  })

  test('covers the same pages as the sitemap', () => {
    assert.deepEqual(
      LLMS_PAGES.map((p) => p.path),
      STATIC_PAGES,
    )
  })

  test('lists posts newest first, with date and summary', () => {
    const txt = buildLlmsTxt(
      SITE,
      [
        post({ slug: 'old', title: 'Old', date: '2026-01-01' }),
        post({ slug: 'new', title: 'New', date: '2026-12-01', summary: 'Fresh.' }),
      ],
      [],
    )
    const section = txt.split('## Blog posts\n\n')[1].split('\n\n')[0]
    assert.equal(
      section,
      '- [New](https://example.dev/blog/new) (2026-12-01): Fresh.\n' +
        '- [Old](https://example.dev/blog/old) (2026-01-01)',
    )
  })

  test('leaves out empty sections', () => {
    const txt = buildLlmsTxt(SITE, [], [])
    assert.doesNotMatch(txt, /## Blog posts|## Projects/)
    assert.match(txt, /## Optional\n\n- \[RSS feed\]\(https:\/\/example\.dev\/feed\.xml\)/)
  })

  test('lists projects with their code and live links', () => {
    const txt = buildLlmsTxt(SITE, [], [
      { name: 'Site', summary: 'This site.', repo: 'https://github.com/jane/site', demo: 'https://example.dev/' },
      { name: 'Tool', summary: 'A tool.' },
    ])
    assert.match(txt, /^- Site: This site\. \(\[code\]\(https:\/\/github\.com\/jane\/site\), \[live\]\(https:\/\/example\.dev\/\)\)$/m)
    assert.match(txt, /^- Tool: A tool\.$/m)
  })

  test('escapes brackets in link text and parentheses in URLs', () => {
    const txt = buildLlmsTxt(SITE, [post({ title: 'Arrays [and] slices', slug: 'a(b)' })], [])
    assert.match(txt, /\[Arrays \\\[and\\\] slices\]\(https:\/\/example\.dev\/blog\/a\(b%29\)/)
  })
})
