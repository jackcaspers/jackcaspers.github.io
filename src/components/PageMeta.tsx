import { useEffect } from 'react'
import { pageTitle, site } from '../data/site'
import { absoluteUrl } from '../lib/seo'

type Props = {
  /** Page name, e.g. "About". Omit on the home page. */
  title?: string
  description: string
  /** Site path for the canonical URL, e.g. "/about". Omit on pages that shouldn't be indexed. */
  path?: string
}

/**
 * Sets the page title, description, canonical link and Open Graph text.
 *
 * index.html already has a default title, description and og:* tags for
 * crawlers that don't run JavaScript. This component updates those tags in
 * place, rather than adding a second copy, so every page has exactly one of each.
 */
export function PageMeta({ title, description, path }: Props) {
  const fullTitle = pageTitle(title)
  const url = path === undefined ? undefined : absoluteUrl(site.url, path)

  useEffect(() => {
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    if (url) setMeta('property', 'og:url', url)
    setCanonical(url)
  }, [fullTitle, description, url])

  return null
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.append(tag)
  }
  tag.content = content
}

function setCanonical(url: string | undefined) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!url) {
    link?.remove()
    return
  }
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.append(link)
  }
  link.href = url
}
