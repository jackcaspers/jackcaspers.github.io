// Rehype plugin that syntax-highlights fenced code blocks with lowlight
// (highlight.js grammars, output as a syntax tree, so no innerHTML).
//
// Only the languages below are bundled: rehype-highlight would pull in all 37
// of highlight.js's "common" languages and double the post page's JS. Add a
// grammar here when a post needs one. Blocks without a language, or with one
// that isn't registered, are left as plain text (no auto-detection).
import bash from 'highlight.js/lib/languages/bash'
import css from 'highlight.js/lib/languages/css'
import diff from 'highlight.js/lib/languages/diff'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import go from 'highlight.js/lib/languages/go'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import python from 'highlight.js/lib/languages/python'
import sql from 'highlight.js/lib/languages/sql'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'
import { createLowlight } from 'lowlight'

const lowlight = createLowlight({
  bash,
  css,
  diff,
  dockerfile,
  go,
  javascript,
  json,
  python,
  sql,
  typescript,
  xml,
  yaml,
})

/** The parts of a hast node this plugin reads or writes. */
type HastNode = {
  type: string
  tagName?: string
  value?: string
  properties?: { className?: unknown }
  children?: HastNode[]
}

/** Adds highlight.js classes to `<pre><code class="language-x">` blocks. */
export function rehypeHighlightCode() {
  return (tree: HastNode) => {
    walk(tree)
  }
}

function walk(node: HastNode) {
  for (const child of node.children ?? []) {
    if (node.tagName === 'pre' && child.tagName === 'code') highlight(child)
    else walk(child)
  }
}

function highlight(code: HastNode) {
  const classes = Array.isArray(code.properties?.className) ? code.properties.className : []
  const language = classes
    .find((c): c is string => typeof c === 'string' && c.startsWith('language-'))
    ?.slice('language-'.length)
  if (!language || !lowlight.registered(language)) return

  code.children = lowlight.highlight(language, textOf(code)).children as HastNode[]
  code.properties = { ...code.properties, className: [...classes, 'hljs'] }
}

function textOf(node: HastNode): string {
  return node.type === 'text' ? (node.value ?? '') : (node.children ?? []).map(textOf).join('')
}
