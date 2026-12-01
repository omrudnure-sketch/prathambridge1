import { createContext, useContext } from 'react'

export const ThemeContext = createContext({
  theme: 'light',
  isTransitioning: false,
  toggleTheme: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}
