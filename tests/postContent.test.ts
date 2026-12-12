import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { describe, test } from 'node:test'
import { site } from '../src/data/site.ts'
import { readPost } from '../src/lib/frontMatter.ts'

// Checks on the real posts in src/content/posts.
const dir = new URL('../src/content/posts/', import.meta.url)
const posts = readdirSync(dir)
  .filter((file) => file.endsWith('.md'))
  .map((file) => readPost(file, readFileSync(new URL(file, dir), 'utf8')))
const published = new Set(posts.filter((p) => !p.draft).map((p) => p.slug))


describe('post content', () => {
  for (const post of posts) {
    test(`${post.slug}: has a title, summary and tags`, () => {
      assert.ok(post.title && post.summary && post.tags.length > 0)
    })

    // Every post so far is AI-assisted. The note is rendered from the flag,
    // so it must not also be written into the body.
    test(`${post.slug}: sets aiAssisted and doesn't repeat the note in the body`, () => {
      assert.equal(post.aiAssisted, true)
      assert.ok(!post.body.includes(site.aiAssistedNote))
    })

    if (post.draft) continue
    test(`${post.slug}: links only to published posts`, () => {
      for (const [, slug] of post.body.matchAll(/\]\(\/blog\/([^)#?\s]+)/g)) {
        assert.ok(published.has(slug), `links to /blog/${slug}, which is a draft or doesn't exist`)
      }
    })
  }
})
