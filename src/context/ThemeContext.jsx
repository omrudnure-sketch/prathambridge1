import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ThemeContext } from '../hooks/useTheme'

const STORAGE_KEY = 'prathambridge-theme'
const ANIMATION_MS = 2000

function applyDocumentTheme(nextTheme) {
  const isDark = nextTheme === 'dark'
  document.documentElement.classList.toggle('dark', isDark)
  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) {
    metaTheme.setAttribute('content', isDark ? '#090E1A' : '#F9F8F4')
  }
}

export function ThemeProvider({ children }) {
  const prefersReducedMotion = useReducedMotion()
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'dark' ? 'dark' : 'light'
  })

  // Keeps overlay preview state: { targetTheme, previewDark, fading }
  const [overlay, setOverlay] = useState(null)
  const timersRef = useRef([])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }, [])

  useEffect(() => {
    applyDocumentTheme(theme)
  }, [theme])

  useEffect(() => clearTimers, [clearTimers])

  const toggleTheme = useCallback(() => {
    if (overlay) return

    const nextTheme = theme === 'light' ? 'dark' : 'light'

    if (prefersReducedMotion) {
      setTheme(nextTheme)
      window.localStorage.setItem(STORAGE_KEY, nextTheme)
      return
    }

    clearTimers()

    // Start overlay in the CURRENT theme state so user sees full 2s morph
    setOverlay({
      targetTheme: nextTheme,
      previewDark: theme === 'dark',
      fading: false,
    })

    // Trigger the 2s CSS sun-to-moon (or moon-to-sun) animation shortly after mount
    const startTimer = setTimeout(() => {
      setOverlay((prev) =>
        prev ? { ...prev, previewDark: nextTheme === 'dark' } : null
      )
    }, 60)

    // After the 2-second animation completes, switch the actual site theme
    const applyTimer = setTimeout(() => {
      setTheme(nextTheme)
      window.localStorage.setItem(STORAGE_KEY, nextTheme)
      setOverlay((prev) => (prev ? { ...prev, fading: true } : null))
    }, ANIMATION_MS + 80)

    // Remove overlay smoothly once faded out
    const cleanupTimer = setTimeout(() => {
      setOverlay(null)
    }, ANIMATION_MS + 420)

    timersRef.current = [startTimer, applyTimer, cleanupTimer]
  }, [overlay, theme, prefersReducedMotion, clearTimers])

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isTransitioning: Boolean(overlay),
        toggleTheme,
      }}
    >
      {children}

      {overlay && (
        <div
          role="status"
          aria-live="polite"
          className={`dm-02-backdrop ${overlay.fading ? 'is-fading' : ''}`}
        >
          <div className={`dm-02 ${overlay.previewDark ? 'is-dark' : ''}`}>
            <div className="dm-02__sky">
              <div className="dm-02__stars">
                <div className="dm-02__star-dot" />
                <div className="dm-02__star-dot" />
                <div className="dm-02__star-dot" />
                <div className="dm-02__star-dot" />
                <div className="dm-02__star-dot" />
                <div className="dm-02__star-dot" />
              </div>
              <div className="dm-02__cloud dm-02__cloud--1" />
              <div className="dm-02__cloud dm-02__cloud--2" />
              <div className="dm-02__body-wrap">
                <div className="dm-02__sun">
                  <div className="dm-02__ray" />
                  <div className="dm-02__ray" />
                  <div className="dm-02__ray" />
                  <div className="dm-02__ray" />
                  <div className="dm-02__ray" />
                  <div className="dm-02__ray" />
                  <div className="dm-02__ray" />
                  <div className="dm-02__ray" />
                </div>
                <div className="dm-02__moon">
                  <div className="dm-02__crater" />
                  <div className="dm-02__crater" />
                  <div className="dm-02__crater" />
                </div>
              </div>
              <div className="dm-02__horizon" />
            </div>

            <div className="dm-02__btn" aria-hidden="true">
              <span className="dm-02__btn-icon dm-02__btn-icon--sun">☀️</span>
              <span className="dm-02__btn-icon dm-02__btn-icon--moon">🌙</span>
            </div>

            <p className="dm-02__caption">
              {overlay.targetTheme === 'dark'
                ? 'Transitioning to Dark Theme...'
                : 'Transitioning to Light Theme...'}
            </p>
          </div>
        </div>
      )}
    </ThemeContext.Provider>
  )
}
