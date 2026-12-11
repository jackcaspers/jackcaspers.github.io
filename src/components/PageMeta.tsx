import { useContext, useEffect } from 'react'
import { pageTitle, site } from '../data/site'
import { absoluteUrl } from '../lib/seo'
import { MetaContext } from './metaContext'

type Props = {
  /** Page name, e.g. "About". Omit on the home page. */
  title?: string
  description: string
  /** Site path for the canonical URL, e.g. "/about". Omit on pages that shouldn't be indexed. */
  path?: string
  /** Ask search engines not to index this page (the 404 page). */
  noindex?: boolean
}

/**
 * Sets the page title, description, canonical link and Open Graph text.
 *
 * The build prerenders each page with these tags already in its HTML (see
 * scripts/prerender.mjs). In the browser, this component updates the same
 * tags in place on client-side navigation, so there is exactly one of each.
 */
export function PageMeta({ title, description, path, noindex = false }: Props) {
  const fullTitle = pageTitle(title)
  const url = path === undefined ? undefined : absoluteUrl(site.url, path)
  useContext(MetaContext)?.({ title: fullTitle, description, url, noindex })

  useEffect(() => {
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    if (url) setMeta('property', 'og:url', url)
    setCanonical(url)
    setNoindex(noindex)
  }, [fullTitle, description, url, noindex])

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

function setNoindex(noindex: boolean) {
  const tag = document.head.querySelector('meta[name="robots"]')
  if (noindex) setMeta('name', 'robots', 'noindex')
  else tag?.remove()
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
