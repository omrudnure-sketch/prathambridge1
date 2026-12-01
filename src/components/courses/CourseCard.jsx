import { motion } from 'framer-motion'
import { ArrowRight, Clock, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'

const CATEGORY_BADGE_MAP = {
  'FullStack Development': 'brand',
  'Frontend Development': 'teal',
  'Mobile Application': 'default',
  'Basic Courses': 'default',
  'Other Specialized Courses': 'teal',
}

export function CourseCard({ course, showApplyButton = true }) {
  const badgeVariant = CATEGORY_BADGE_MAP[course.category] || 'default'
  const visibleTech = course.technologies.slice(0, 4)
  const extraCount = Math.max(0, course.technologies.length - visibleTech.length)

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-colors duration-200 hover:border-[#93C5FD] hover:shadow-[0_12px_30px_-12px_rgba(15,33,58,0.12)]"
    >
      <div className="flex items-center justify-between gap-2">
        <Badge variant={badgeVariant}>{course.category}</Badge>
        {course.featured && (
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#0D9488]">
            Core Track
          </span>
        )}
      </div>

      <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#171B26] transition-colors group-hover:text-[#1D4ED8]">
        <Link to={`/courses/${course.slug}`} className="focus:outline-none">
          {course.title}
        </Link>
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#526075]">
        {course.shortDescription}
      </p>

      {/* Key technologies */}
      <div className="mt-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#334155]">
          <Layers className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
          <span>Technologies Covered</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#E2E8F0] bg-[#F6F8FA] px-2 py-0.5 font-mono text-[11px] text-[#334155]"
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="rounded-md bg-[#EDF2F7] px-2 py-0.5 font-mono text-[11px] text-[#526075]">
              +{extraCount} more
            </span>
          )}
        </div>
      </div>

      {/* Duration status */}
      <div className="mt-5 flex items-center gap-2 border-t border-[#E2E8F0] pt-4 text-xs text-[#526075]">
        <Clock className="h-3.5 w-3.5 shrink-0 text-[#667085]" aria-hidden="true" />
        <span>{course.duration || course.durationDisplay}</span>
      </div>

      {/* Actions */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <Button
          to={`/courses/${course.slug}`}
          variant={showApplyButton ? 'secondary' : 'primary'}
          size="sm"
          className="flex-1"
        >
          Explore Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Button>

        {showApplyButton && (
          <Button
            to={`/contact?course=${encodeURIComponent(course.title)}`}
            variant="primary"
            size="sm"
            className="flex-1"
          >
            Apply Now
          </Button>
        )}
      </div>
    </motion.article>
  )
}
