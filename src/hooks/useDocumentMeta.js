import { useEffect } from 'react'

function upsertMeta(selector, attributeName, attributeValue, content) {
  if (!content) return
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attributeName, attributeValue)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

/**
 * Updates per-route document title, meta description, Open Graph tags, and optional canonical URL.
 */
export function useDocumentMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | PrathamBridge`
      : 'PrathamBridge | Bridging Campus Learning & Industry Engineering'
    document.title = fullTitle

    if (description) {
      upsertMeta('meta[name="description"]', 'name', 'description', description)
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
    }

    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)

    const configuredOrigin = import.meta.env.VITE_SITE_URL?.trim()?.replace(/\/$/, '')
    if (configuredOrigin) {
      const canonicalUrl = `${configuredOrigin}${path.startsWith('/') ? path : `/${path}`}`
      let canonical = document.head.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', canonicalUrl)
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    }
  }, [title, description, path])
}
