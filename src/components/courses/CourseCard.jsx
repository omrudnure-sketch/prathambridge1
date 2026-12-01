import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

export function CourseCard({ course, showApplyButton = true }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-5 transition-all duration-200',
        course.featured
          ? 'border-[#93C5FD] shadow-[0_8px_24px_-12px_rgba(29,78,216,0.18)] hover:border-[#1D4ED8] hover:shadow-[0_18px_36px_-14px_rgba(29,78,216,0.28)]'
          : 'border-[#E2E8F0] shadow-[0_4px_16px_-10px_rgba(15,33,58,0.08)] hover:border-[#60A5FA] hover:shadow-[0_16px_34px_-12px_rgba(29,78,216,0.20)]'
      )}
    >
      {/* Top hover sweep accent bar */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#1D4ED8] to-[#0D9488] transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      {/* Top 16:9 Language / Course Visual */}
      <Link
        to={`/courses/${course.slug}`}
        className="block overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] focus:outline-none"
        aria-label={`View details for ${course.title}`}
      >
        <div className="aspect-[16/9] w-full overflow-hidden">
          <img
            src={course.bannerImage}
            alt={course.bannerAlt}
            width={640}
            height={360}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </Link>

      {/* Centered Title & Concise Course Details */}
      <div className="mt-5 flex flex-1 flex-col items-center px-1 text-center">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#1D4ED8]">
          {course.category}
        </span>

        <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#171B26] transition-colors group-hover:text-[#1D4ED8]">
          <Link to={`/courses/${course.slug}`} className="focus:outline-none">
            {course.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#526075]">
          {course.shortDescription}
        </p>
      </div>

      {/* Centered Side-by-Side Buttons: Enroll Now (Cobalt Blue) & Explore Now (Deep Navy) */}
      <div className="mt-6 flex items-center justify-center gap-3">
        {showApplyButton && (
          <Button
            to={`/contact?course=${encodeURIComponent(course.title)}`}
            variant="primary"
            size="sm"
            className="flex-1"
          >
            Enroll Now
          </Button>
        )}

        <Button
          to={`/courses/${course.slug}`}
          variant="navy"
          size="sm"
          className="flex-1 group/btn"
        >
          <span>Explore Now</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
        </Button>
      </div>
    </motion.article>
  )
}
