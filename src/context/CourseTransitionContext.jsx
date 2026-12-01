import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { CourseTransitionContext } from '../hooks/useCourseTransition'

export function CourseTransitionProvider({ children }) {
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()
  const [transitionState, setTransitionState] = useState(null)
  const timersRef = useRef([])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  useEffect(() => {
    if (!transitionState) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        clearTimers()
        setTransitionState(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [transitionState, clearTimers])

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

      clearTimers()
      setTransitionState({ course, phase: 'entering' })

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionState((prev) => (prev ? { ...prev, phase: 'open' } : null))
        })
      })

      const navTimer = setTimeout(() => {
        navigate(targetPath)
        setTransitionState((prev) => (prev ? { ...prev, phase: 'fading' } : null))
      }, 650)

      const cleanupTimer = setTimeout(() => {
        setTransitionState(null)
      }, 940)

      timersRef.current = [navTimer, cleanupTimer]
    },
    [navigate, prefersReducedMotion, clearTimers]
  )

  return (
    <CourseTransitionContext.Provider value={{ openCourse }}>
      {children}

      {transitionState && (
        <div
          aria-hidden="true"
          className={`course-transition-overlay ${
            transitionState.phase === 'open' || transitionState.phase === 'fading'
              ? 'is-open'
              : ''
          } ${transitionState.phase === 'fading' ? 'is-fading' : ''}`}
        >
          <div className="course-transition-square">
            <div className="course-transition-card">
              <div
                className="course-transition-card-img"
                style={{ backgroundImage: `url(${transitionState.course.bannerImage})` }}
              />
              <div className="course-transition-card-scrim" />

              <div className="course-transition-title-wrap">
                <span className="course-transition-eyebrow">
                  {transitionState.course.category}
                </span>
                <div className="course-transition-title-clip">
                  <h2 className="course-transition-title">
                    {transitionState.course.title}
                  </h2>
                </div>
                <div className="course-transition-copy-overflow">
                  <span className="course-transition-copy-wrap">
                    Opening Syllabus &amp; Course Details
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </CourseTransitionContext.Provider>
  )
}
