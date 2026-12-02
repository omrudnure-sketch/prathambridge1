import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Renders verified numeric values immediately in SSR/static HTML and animates
 * smoothly on interactive value updates in the browser.
 */
export function AnimatedCounter({ value, suffix = '', prefix = '' }) {
  const prefersReducedMotion = useReducedMotion()
  const numericValue = typeof value === 'number' ? value : 0
  const [animatedDisplay, setAnimatedDisplay] = useState(numericValue)
  const prevValueRef = useRef(numericValue)

  useEffect(() => {
    if (prefersReducedMotion || typeof value !== 'number') {
      prevValueRef.current = numericValue
      return undefined
    }

    const from = prevValueRef.current === numericValue ? numericValue : Math.round(numericValue * 0.45)
    prevValueRef.current = numericValue
    if (from === numericValue) {
      return undefined
    }

    const duration = 520
    const startTime = performance.now()
    let frameId

    const tick = (now) => {
      const elapsed = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - elapsed, 3)
      setAnimatedDisplay(Math.round(from + (numericValue - from) * eased))
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [numericValue, value, prefersReducedMotion])

  const shownValue = prefersReducedMotion || typeof value !== 'number' ? numericValue : animatedDisplay

  return (
    <span>
      {prefix}
      {shownValue}
      {suffix}
    </span>
  )
}
