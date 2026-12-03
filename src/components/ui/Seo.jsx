import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { company } from '../../content/site'

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

/**
 * Per-route metadata. Updates the tags shipped in index.html (which carry the
 * defaults for crawlers that do not run JavaScript) instead of duplicating them.
 */
export default function Seo({ title, description = company.description }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title ? `${title} — ${company.name}` : `${company.name} — ${company.tagline}`
    const url = `${company.domain}${pathname === '/' ? '/' : pathname}`

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [title, description, pathname])

  return null
}
