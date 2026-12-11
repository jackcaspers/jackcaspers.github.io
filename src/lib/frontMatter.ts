// Pure helpers for Markdown post files. No Vite or browser APIs here, so the
// same code runs in the app, in vite.config.ts (sitemap) and in `node --test`.

export type FrontMatter = Record<string, string | string[]>

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/

/** Minimal front matter parser: `key: value` lines, plus `[a, b]` lists. */
export function parseFrontMatter(raw: string): { data: FrontMatter; body: string } {
  const match = FRONT_MATTER.exec(raw)
  if (!match) return { data: {}, body: raw }
  const data: FrontMatter = {}
  for (const line of match[1].split(/\r?\n/)) {
    const sep = line.indexOf(':')
    if (sep === -1) continue
    const key = line.slice(0, sep).trim()
    const value = line.slice(sep + 1).trim()
    const unquote = (s: string) => s.replace(/^(['"])(.*)\1$/, '$2')
    data[key] =
      value.startsWith('[') && value.endsWith(']')
        ? value.slice(1, -1).split(',').map((s) => unquote(s.trim())).filter(Boolean)
        : unquote(value)
  }
  return { data, body: match[2] }
}

/** File name without extension, e.g. "2026-12-10-my-post" for ".../2026-12-10-my-post.md". */
export function baseName(path: string): string {
  return path.split('/').pop()!.replace(/\.md$/, '')
}

/** URL slug for a post file: the file name without its date prefix. */
export function slugFromPath(path: string): string {
  return baseName(path).replace(/^\d{4}-\d{2}-\d{2}-/, '')
}

export function isDraft(data: FrontMatter): boolean {
  return data.draft === 'true'
}
