import { createContext, useContext } from 'react'

export const SeoCollectorContext = createContext(null)

export function useSeoCollector() {
  return useContext(SeoCollectorContext)
}

