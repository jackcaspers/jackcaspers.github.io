import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { adjacentPosts, filterByTag, tagCounts, tagUrl } from '../src/lib/postNav.ts'

// Newest first, like `posts` in src/lib/posts.ts.
const posts = [
  { slug: 'c', tags: ['go', 'kafka'] },
  { slug: 'b', tags: ['react'] },
  { slug: 'a', tags: ['go', 'go'] },
]

describe('tagCounts', () => {
  test('counts each tag once per post, sorted by name', () => {
    assert.deepEqual(tagCounts(posts), [
      { tag: 'go', count: 2 },
      { tag: 'kafka', count: 1 },
      { tag: 'react', count: 1 },
    ])
  })

  test('no posts, no tags', () => {
    assert.deepEqual(tagCounts([]), [])
  })
})

describe('filterByTag', () => {
  test('keeps posts with the tag, in order', () => {
    assert.deepEqual(filterByTag(posts, 'go').map((p) => p.slug), ['c', 'a'])
  })

  test('no tag means every post', () => {
    assert.equal(filterByTag(posts, null), posts)
    assert.equal(filterByTag(posts, ''), posts)
  })

  test('an unknown tag matches nothing', () => {
    assert.deepEqual(filterByTag(posts, 'rust'), [])
  })
})

describe('adjacentPosts', () => {
  test('a middle post has both neighbours', () => {
    const { newer, older } = adjacentPosts(posts, 'b')
    assert.equal(newer?.slug, 'c')
    assert.equal(older?.slug, 'a')
  })

  test('the newest post has no newer one, the oldest no older one', () => {
    assert.deepEqual(adjacentPosts(posts, 'c'), { newer: undefined, older: posts[1] })
    assert.deepEqual(adjacentPosts(posts, 'a'), { newer: posts[1], older: undefined })
  })

  test('an unknown slug has no neighbours', () => {
    assert.deepEqual(adjacentPosts(posts, 'zzz'), {})
  })
})

describe('tagUrl', () => {
  test('links to the filtered blog index, encoding the tag', () => {
    assert.equal(tagUrl('go'), '/blog?tag=go')
    assert.equal(tagUrl('c++ & go'), '/blog?tag=c%2B%2B%20%26%20go')
    assert.equal(tagUrl(), '/blog')
  })
})
