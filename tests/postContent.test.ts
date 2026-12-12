import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { describe, test } from 'node:test'
import { readPost } from '../src/lib/frontMatter.ts'

// Checks on the real posts in src/content/posts.
const dir = new URL('../src/content/posts/', import.meta.url)
const posts = readdirSync(dir)
  .filter((file) => file.endsWith('.md'))
  .map((file) => readPost(file, readFileSync(new URL(file, dir), 'utf8')))
const published = new Set(posts.filter((p) => !p.draft).map((p) => p.slug))

const AI_NOTE = '*This post was drafted with AI assistance and reviewed and edited by me.*'

describe('post content', () => {
  for (const post of posts) {
    test(`${post.slug}: has a title, summary and tags`, () => {
      assert.ok(post.title && post.summary && post.tags.length > 0)
    })

    test(`${post.slug}: ends with the AI-assistance note`, () => {
      assert.ok(post.body.trimEnd().endsWith(AI_NOTE))
    })

    if (post.draft) continue
    test(`${post.slug}: links only to published posts`, () => {
      for (const [, slug] of post.body.matchAll(/\]\(\/blog\/([^)#?\s]+)/g)) {
        assert.ok(published.has(slug), `links to /blog/${slug}, which is a draft or doesn't exist`)
      }
    })
  }
})
