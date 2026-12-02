import { SeoCollectorContext } from '../hooks/useSeoCollector'

export function SeoProvider({ onResolveSeo = null, siteUrl, children }) {
  return (
    <SeoCollectorContext.Provider value={{ onResolveSeo, siteUrl }}>
      {children}
    </SeoCollectorContext.Provider>
  )
}

