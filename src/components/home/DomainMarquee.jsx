import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { COURSES } from '../../data/courses'
import { useCourseTransition } from '../../hooks/useCourseTransition'

export function DomainMarquee() {
  const prefersReducedMotion = useReducedMotion()
  const { openCourse } = useCourseTransition()
  const items = COURSES.slice(0, 14)

  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Available program tracks"
        className="border-b border-[#DDE5F0] bg-[#F4F7FB] py-5"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-2.5 px-4 sm:px-6 lg:px-8">
          {items.map((course) => (
            <Link
              key={course.slug}
              to={`/courses/${course.slug}`}
              onClick={(e) => openCourse(course, e)}
              className="inline-flex items-center gap-2 rounded-full border border-[#DDE5F0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0369A1] hover:text-[#0369A1]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" aria-hidden="true" />
              {course.title}
            </Link>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section
      aria-label="Program tracks showcase"
      className="group relative overflow-hidden border-b border-[#DDE5F0] bg-[#F4F7FB] py-4"
    >
      {/* Left/Right edge masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F4F7FB] to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F4F7FB] to-transparent sm:w-24"
      />

      <motion.div
        className="flex w-max gap-3"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
      >
        {[...items, ...items].map((course, idx) => (
          <Link
            key={`${course.slug}-${idx}`}
            to={`/courses/${course.slug}`}
            onClick={(e) => openCourse(course, e)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DDE5F0] bg-white px-4 py-1.5 text-xs font-medium text-[#0F172A] shadow-2xs transition-colors hover:border-[#0369A1] hover:bg-[#F0F9FF] hover:text-[#0369A1]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" aria-hidden="true" />
            <span>{course.title}</span>
          </Link>
        ))}
      </motion.div>
    </section>
  )
}
