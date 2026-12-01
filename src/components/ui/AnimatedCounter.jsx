import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/**
 * Renders animated numbers ONLY when verified numeric values are provided.
 */
export function AnimatedCounter({ value, suffix = '', prefix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView || typeof value !== 'number') return

    const duration = 900
    const startTime = performance.now()
    let frameId

    const tick = (now) => {
      const elapsed = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - elapsed, 3)
      setDisplay(Math.round(value * eased))
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [inView, value])

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
