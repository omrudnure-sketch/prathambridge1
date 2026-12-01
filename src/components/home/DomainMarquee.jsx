import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { COURSES } from '../../data/courses'

export function DomainMarquee() {
  const prefersReducedMotion = useReducedMotion()
  const items = COURSES.slice(0, 14)

  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Available program tracks"
        className="border-b border-[#E4E0D8] bg-[#EFECE5] py-5"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-2.5 px-4 sm:px-6 lg:px-8">
          {items.map((course) => (
            <Link
              key={course.slug}
              to={`/courses/${course.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#DFDBD2] bg-white px-3.5 py-1.5 text-xs font-medium text-[#141A24] transition-colors hover:border-[#1A4B8C] hover:text-[#1A4B8C]"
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
      className="group relative overflow-hidden border-b border-[#E4E0D8] bg-[#EFECE5] py-4"
    >
      {/* Left/Right edge masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#EFECE5] to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#EFECE5] to-transparent sm:w-24"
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
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DFDBD2] bg-white px-4 py-1.5 text-xs font-medium text-[#141A24] shadow-2xs transition-colors hover:border-[#1A4B8C] hover:bg-[#EBF2FA] hover:text-[#1A4B8C]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" aria-hidden="true" />
            <span>{course.title}</span>
          </Link>
        ))}
      </motion.div>
    </section>
  )
}
