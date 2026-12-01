import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CourseTransitionContext } from '../hooks/useCourseTransition'

function getTargetRect() {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const width = Math.min(820, vw - 32)
  const height = Math.min(480, vh - 96)
  return {
    top: Math.max(48, (vh - height) / 2),
    left: (vw - width) / 2,
    width,
    height,
  }
}

export function CourseTransitionProvider({ children }) {
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()
  const [active, setActive] = useState(null)
  const timersRef = useRef([])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  useEffect(() => {
    if (!active) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        clearTimers()
        setActive(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active, clearTimers])

  const openCourse = useCallback(
    (course, event) => {
      if (!course?.slug) return

      if (
        event &&
        (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      ) {
        return
      }

      if (event) {
        event.preventDefault()
      }

      const targetPath = `/courses/${course.slug}`

      if (prefersReducedMotion) {
        navigate(targetPath)
        return
      }

      const cardEl = event?.currentTarget?.closest?.('[data-course-card]')
      const rect = cardEl?.getBoundingClientRect?.()
      const targetRect = getTargetRect()

      const originRect =
        rect && rect.width > 120 && rect.height > 120
          ? {
              top: rect.top,
              left: rect.left,
              width: rect.width,
              height: rect.height,
            }
          : {
              top: targetRect.top + 28,
              left: targetRect.left + 20,
              width: targetRect.width - 40,
              height: targetRect.height - 32,
            }

      clearTimers()
      setActive({ course, originRect, targetRect, fading: false })

      const navTimer = setTimeout(() => {
        navigate(targetPath)
        setActive((prev) => (prev ? { ...prev, fading: true } : null))
      }, 330)

      const endTimer = setTimeout(() => {
        setActive(null)
      }, 560)

      timersRef.current = [navTimer, endTimer]
    },
    [navigate, prefersReducedMotion, clearTimers]
  )

  return (
    <CourseTransitionContext.Provider value={{ openCourse }}>
      {children}

      <AnimatePresence>
        {active && (
          <motion.div
            key="course-morph-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: active.fading ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-[#F4F7FB]/80 backdrop-blur-md"
          >
            <motion.div
              initial={{
                top: active.originRect.top,
                left: active.originRect.left,
                width: active.originRect.width,
                height: active.originRect.height,
                borderRadius: 16,
                opacity: 0.96,
              }}
              animate={{
                top: active.targetRect.top,
                left: active.targetRect.left,
                width: active.targetRect.width,
                height: active.targetRect.height,
                borderRadius: 24,
                opacity: active.fading ? 0 : 1,
                scale: active.fading ? 1.02 : 1,
              }}
              transition={{
                duration: active.fading ? 0.22 : 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed flex flex-col overflow-hidden border border-[#BAE6FD] bg-white p-6 shadow-[0_28px_70px_-18px_rgba(11,30,54,0.22)] sm:p-8"
            >
              <div className="aspect-[16/9] w-full max-h-[260px] overflow-hidden rounded-xl border border-[#DDE5F0] bg-[#F4F7FB]">
                <img
                  src={active.course.bannerImage}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6 flex flex-1 flex-col items-center justify-center text-center">
                <span className="rounded-full bg-[#E0F2FE] px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[#0369A1]">
                  {active.course.category}
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                  {active.course.title}
                </h2>
                <p className="mt-2 max-w-lg text-sm text-[#475569]">
                  {active.course.shortDescription}
                </p>
              </div>

              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                <motion.div
                  initial={{ width: '15%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-gradient-to-r from-[#0369A1] to-[#0D9488]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CourseTransitionContext.Provider>
  )
}
