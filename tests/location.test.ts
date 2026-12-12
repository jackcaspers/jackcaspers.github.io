import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, test } from 'node:test'
import { site } from '../src/data/site.ts'

// The site states the same city as the public resume's header ("Edina, MN").
const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const city = site.location.split(',')[0]

describe('location', () => {
  test('matches the resume header', () => {
    assert.equal(site.location, 'Edina, MN')
  })

  test('the default description names the same city', () => {
    assert.match(site.description, new RegExp(`\\b${city}\\b`))
  })

  test('index.html carries the same description as site.ts', () => {
    assert.ok(read('index.html').includes(`content="${site.description}"`))
  })

  for (const path of ['index.html', 'src/data/site.ts', 'src/pages/About.tsx', 'src/pages/Home.tsx']) {
    test(`${path} doesn't give a different home city`, () => {
      assert.doesNotMatch(read(path), /Minneapolis|St\.? Paul/)
    })
  }
})
