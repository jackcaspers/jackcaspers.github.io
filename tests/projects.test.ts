import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { projects } from '../src/data/projects.ts'

describe('projects', () => {
  test('names are unique (they are the React keys)', () => {
    const names = projects.map((p) => p.name)
    assert.equal(new Set(names).size, names.length)
  })

  test('repo and demo links are absolute https URLs', () => {
    for (const { name, repo, demo } of projects) {
      for (const link of [repo, demo]) {
        if (link === undefined) continue
        assert.equal(new URL(link).protocol, 'https:', `${name}: ${link}`)
      }
    }
  })

  test('at least one project is featured on the home page', () => {
    assert.ok(projects.some((p) => p.featured))
  })
})
