import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, test } from 'node:test'
import { site } from '../src/data/site.ts'

// The PDF is public: guard against an export that still has contact details.
const pdf = readFileSync(new URL(`../public${site.resumePdf}`, import.meta.url))
const raw = pdf.toString('latin1')

describe('public resume PDF', () => {
  test('exists and is a PDF', () => {
    assert.equal(raw.slice(0, 5), '%PDF-')
  })

  test('has no mailto or tel links', () => {
    assert.doesNotMatch(raw, /mailto:|tel:/i)
  })

  test('every link in it is https', () => {
    for (const [, uri] of raw.matchAll(/\/URI\s*\(([^)]*)\)/g)) {
      assert.match(uri, /^https:\/\//, uri)
    }
  })
})
