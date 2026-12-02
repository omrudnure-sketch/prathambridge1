import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useReducedMotion } from 'framer-motion'
import { ThemeContext } from '../hooks/useTheme'

const STORAGE_KEY = 'prathambridge-theme'
const ANIMATION_MS = 1000

function applyDocumentTheme(nextTheme) {
  const isDark = nextTheme === 'dark'
  document.documentElement.classList.toggle('dark', isDark)
  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) {
    metaTheme.setAttribute('content', isDark ? '#0C0F14' : '#F8F7F4')
  }
}

export function ThemeProvider({ children }) {
  const prefersReducedMotion = useReducedMotion()
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'dark' ? 'dark' : 'light'
  })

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

    setOverlay({
      targetTheme: nextTheme,
      previewDark: theme === 'dark',
      entered: false,
      fading: false,
    })

    const enterTimer = setTimeout(() => {
      setOverlay((prev) => (prev ? { ...prev, entered: true } : null))
    }, 15)

    const startTimer = setTimeout(() => {
      setOverlay((prev) =>
        prev ? { ...prev, previewDark: nextTheme === 'dark' } : null
      )
    }, 40)

    const applyTimer = setTimeout(() => {
      setTheme(nextTheme)
      window.localStorage.setItem(STORAGE_KEY, nextTheme)
      setOverlay((prev) => (prev ? { ...prev, fading: true } : null))
    }, ANIMATION_MS + 40)

    const cleanupTimer = setTimeout(() => {
      setOverlay(null)
    }, ANIMATION_MS + 300)

    timersRef.current = [enterTimer, startTimer, applyTimer, cleanupTimer]
  }, [overlay, theme, prefersReducedMotion, clearTimers])

  const portalNode =
    overlay && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="status"
            aria-live="polite"
            className={`dm-02-fullscreen ${overlay.entered ? 'is-entered' : ''} ${
              overlay.fading ? 'is-fading' : ''
            }`}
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
                  <div className="dm-02__star-dot" />
                  <div className="dm-02__star-dot" />
                  <div className="dm-02__star-dot" />
                  <div className="dm-02__star-dot" />
                </div>

                <div className="dm-02__cloud dm-02__cloud--1" />
                <div className="dm-02__cloud dm-02__cloud--2" />
                <div className="dm-02__cloud dm-02__cloud--3" />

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

                <div className="dm-02__center-hud">
                  <div className="dm-02__btn" aria-hidden="true">
                    <span className="dm-02__btn-icon dm-02__btn-icon--sun">☀️</span>
                    <span className="dm-02__btn-icon dm-02__btn-icon--moon">🌙</span>
                  </div>
                  <p className="dm-02__caption">
                    {overlay.targetTheme === 'dark'
                      ? 'Switching to Dark Mode...'
                      : 'Switching to Light Mode...'}
                  </p>
                </div>

                <div className="dm-02__horizon" />
              </div>
            </div>
          </div>,
          document.body
        )
      : null

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isTransitioning: Boolean(overlay),
        toggleTheme,
      }}
    >
      {children}
      {portalNode}
    </ThemeContext.Provider>
  )
}
