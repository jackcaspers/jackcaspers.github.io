import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { shouldHydrate } from '../src/lib/hydrate.ts'

const at = (pathname: string, search = '') => ({ pathname, search })

describe('shouldHydrate', () => {
  test('hydrates when the HTML was prerendered for this path', () => {
    assert.equal(shouldHydrate('/', at('/')), true)
    assert.equal(shouldHydrate('/about', at('/about')), true)
    assert.equal(shouldHydrate('/blog/a-post', at('/blog/a-post')), true)
  })

  test('ignores a trailing slash', () => {
    assert.equal(shouldHydrate('/blog', at('/blog/')), true)
  })

  test('renders from scratch without prerendered HTML (dev server)', () => {
    assert.equal(shouldHydrate(undefined, at('/about')), false)
    assert.equal(shouldHydrate('', at('/')), false)
  })

  test('renders from scratch on 404.html, which is served for any unknown URL', () => {
    assert.equal(shouldHydrate('/404', at('/blog/missing')), false)
    assert.equal(shouldHydrate('/404', at('/404')), false)
  })

  test('renders from scratch when the URL differs from the prerendered path', () => {
    assert.equal(shouldHydrate('/blog', at('/blog/other')), false)
  })

  test('renders from scratch when there is a query string (e.g. a tag filter)', () => {
    assert.equal(shouldHydrate('/blog', at('/blog', '?tag=go')), false)
  })
})
