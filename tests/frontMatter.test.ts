import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { baseName, isAiAssisted, isDraft, parseFrontMatter, readPost, slugFromPath } from '../src/lib/frontMatter.ts'

describe('parseFrontMatter', () => {
  test('reads strings, quoted strings and lists', () => {
    const raw = '---\ntitle: "Hello: world"\ntags: [go, \'kafka\']\ndraft: true\n---\nBody text\n'
    const { data, body } = parseFrontMatter(raw)
    assert.deepEqual(data, { title: 'Hello: world', tags: ['go', 'kafka'], draft: 'true' })
    assert.equal(body, 'Body text\n')
  })

  test('handles Windows line endings', () => {
    const { data, body } = parseFrontMatter('---\r\ntitle: Hi\r\n---\r\nBody')
    assert.deepEqual(data, { title: 'Hi' })
    assert.equal(body, 'Body')
  })

  test('returns the whole file as the body when there is no front matter', () => {
    assert.deepEqual(parseFrontMatter('# Just text'), { data: {}, body: '# Just text' })
  })
})

describe('post file names', () => {
  test('baseName drops the directory and extension', () => {
    assert.equal(baseName('../content/posts/2026-12-10-my-post.md'), '2026-12-10-my-post')
  })

  test('slugFromPath drops the date prefix', () => {
    assert.equal(slugFromPath('../content/posts/2026-12-10-my-post.md'), 'my-post')
    assert.equal(slugFromPath('2026-12-10-my-post.md'), 'my-post')
    assert.equal(slugFromPath('undated.md'), 'undated')
  })
})

describe('isDraft', () => {
  test('only draft: true is a draft', () => {
    assert.equal(isDraft({ draft: 'true' }), true)
    assert.equal(isDraft({ draft: 'false' }), false)
    assert.equal(isDraft({}), false)
  })
})

describe('isAiAssisted', () => {
  test('only aiAssisted: true is AI-assisted', () => {
    assert.equal(isAiAssisted({ aiAssisted: 'true' }), true)
    assert.equal(isAiAssisted({ aiAssisted: 'false' }), false)
    assert.equal(isAiAssisted({}), false)
  })
})

describe('readPost', () => {
  test('reads metadata from front matter', () => {
    const raw = '---\ntitle: Hello\nsummary: Short\ntags: [go]\ndate: 2026-12-12\ndraft: true\naiAssisted: true\n---\nBody'
    assert.deepEqual(readPost('posts/2026-12-10-hello.md', raw), {
      slug: 'hello',
      title: 'Hello',
      date: '2026-12-12',
      summary: 'Short',
      tags: ['go'],
      draft: true,
      aiAssisted: true,
      body: 'Body',
    })
  })

  test('falls back to the file name for the date and title', () => {
    const post = readPost('2026-12-10-hello.md', 'Just a body')
    assert.equal(post.date, '2026-12-10')
    assert.equal(post.title, '2026-12-10-hello')
    assert.equal(post.summary, '')
    assert.deepEqual(post.tags, [])
    assert.equal(post.draft, false)
    assert.equal(post.aiAssisted, false)
  })
})
