import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { baseName, isDraft, parseFrontMatter, slugFromPath } from '../src/lib/frontMatter.ts'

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
