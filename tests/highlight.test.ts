import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { rehypeHighlightCode } from '../src/lib/highlight.ts'

type El = { type: string; tagName?: string; value?: string; properties?: { className?: unknown }; children?: El[] }

const text = (value: string): El => ({ type: 'text', value })
const code = (source: string, className?: string[]): El => ({
  type: 'element',
  tagName: 'code',
  properties: className ? { className } : {},
  children: [text(source)],
})
const pre = (child: El): El => ({ type: 'element', tagName: 'pre', properties: {}, children: [child] })
const root = (...children: El[]): El => ({ type: 'root', children })

function run(tree: El): El {
  rehypeHighlightCode()(tree)
  return tree
}

/** Concatenated text, to check highlighting never changes the code itself. */
const textOf = (n: El): string => (n.type === 'text' ? n.value! : (n.children ?? []).map(textOf).join(''))

/** Every class used anywhere under a node. */
const classesIn = (n: El): string[] => [
  ...(Array.isArray(n.properties?.className) ? (n.properties.className as string[]) : []),
  ...(n.children ?? []).flatMap(classesIn),
]

describe('rehypeHighlightCode', () => {
  test('highlights a block with a registered language', () => {
    const block = code('func main() {}\n', ['language-go'])
    run(root(pre(block)))
    assert.deepEqual(block.properties?.className, ['language-go', 'hljs'])
    assert.ok(classesIn(block).includes('hljs-keyword'))
    assert.equal(textOf(block), 'func main() {}\n')
  })

  test('accepts language aliases such as ts and sh', () => {
    for (const lang of ['ts', 'sh', 'yml', 'golang']) {
      const block = code('x', [`language-${lang}`])
      run(root(pre(block)))
      assert.deepEqual(block.properties?.className, [`language-${lang}`, 'hljs'], lang)
    }
  })

  test('leaves unlabelled and unknown-language blocks as plain text', () => {
    const plain = code('just text')
    const unknown = code('fn main() {}', ['language-rust'])
    run(root(pre(plain), pre(unknown)))
    assert.deepEqual(plain.children, [text('just text')])
    assert.deepEqual(unknown.children, [text('fn main() {}')])
    assert.deepEqual(unknown.properties?.className, ['language-rust'])
  })

  test('ignores inline code outside <pre>', () => {
    const inline = code('const x = 1', ['language-ts'])
    run(root({ type: 'element', tagName: 'p', children: [inline] }))
    assert.deepEqual(inline.children, [text('const x = 1')])
  })

  test('finds code blocks nested inside other elements', () => {
    const block = code('SELECT 1', ['language-sql'])
    run(root({ type: 'element', tagName: 'li', children: [pre(block)] }))
    assert.ok(classesIn(block).includes('hljs-keyword'))
  })

  test('keeps markup in the code as text, not HTML', () => {
    const block = code('<script>alert(1)</script>', ['language-xml'])
    run(root(pre(block)))
    assert.equal(textOf(block), '<script>alert(1)</script>')
    assert.ok(!JSON.stringify(block).includes('"tagName":"script"'))
  })
})
