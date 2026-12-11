import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { buildFeed, type FeedPost, rssDate } from '../src/lib/feed.ts'

const SITE = { name: 'Jane Doe', url: 'https://example.dev', description: 'Notes & things' }

const post = (over: Partial<FeedPost>): FeedPost => ({
  slug: 'a-post',
  title: 'A post',
  date: '2026-12-10',
  summary: '',
  tags: [],
  ...over,
})

describe('rssDate', () => {
  test('formats a day as an RFC 822 date at midnight UTC', () => {
    assert.equal(rssDate('2026-12-10'), 'Thu, 10 Dec 2026 00:00:00 GMT')
  })
})

describe('buildFeed', () => {
  test('describes the channel, with a self link and escaped text', () => {
    const xml = buildFeed(SITE, [])
    assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<rss version="2\.0"/)
    assert.match(xml, /<title>Jane Doe<\/title>/)
    assert.match(xml, /<link>https:\/\/example\.dev\/blog<\/link>/)
    assert.match(xml, /<description>Notes &amp; things<\/description>/)
    assert.match(xml, /<atom:link href="https:\/\/example\.dev\/feed\.xml" rel="self"/)
  })

  test('an empty feed has no items and no lastBuildDate', () => {
    const xml = buildFeed(SITE, [])
    assert.doesNotMatch(xml, /<item>|lastBuildDate/)
  })

  test('lists posts newest first with link, guid, date, summary and tags', () => {
    const xml = buildFeed(SITE, [
      post({ slug: 'old', title: 'Old', date: '2026-01-05' }),
      post({ slug: 'new', title: 'New <one>', date: '2026-12-10', summary: 'Hi', tags: ['go', 'kafka'] }),
    ])
    assert.ok(xml.indexOf('<title>New &lt;one&gt;</title>') < xml.indexOf('<title>Old</title>'))
    assert.match(xml, /<lastBuildDate>Thu, 10 Dec 2026 00:00:00 GMT<\/lastBuildDate>/)
    assert.match(
      xml,
      new RegExp(
        [
          '<item>',
          '<title>New &lt;one&gt;</title>',
          '<link>https://example.dev/blog/new</link>',
          '<guid isPermaLink="true">https://example.dev/blog/new</guid>',
          '<pubDate>Thu, 10 Dec 2026 00:00:00 GMT</pubDate>',
          '<description>Hi</description>',
          '<category>go</category>',
          '<category>kafka</category>',
          '</item>',
        ].join('\\s*'),
      ),
    )
  })

  test('leaves out an empty summary', () => {
    const xml = buildFeed(SITE, [post({})])
    assert.doesNotMatch(xml, /<item>[\s\S]*<description>/)
  })
})
