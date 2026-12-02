import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppContent } from './App.jsx'
import { ALL_INDEXABLE_ROUTES } from './data/seo.js'

export { ALL_INDEXABLE_ROUTES }

export function getPrerenderRoutes() {
  return [...ALL_INDEXABLE_ROUTES.map((r) => r.path), '/404']
}

export function renderRoute(url, { siteUrl = '' } = {}) {
  let capturedSeo = null
  const onResolveSeo = (seo) => {
    capturedSeo = seo
  }

  const html = renderToString(
    createElement(
      StaticRouter,
      { location: url },
      createElement(AppContent, { onResolveSeo, siteUrl })
    )
  )

  return {
    html,
    seo: capturedSeo,
  }
}

