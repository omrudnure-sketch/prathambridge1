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
        'group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-[var(--pb-card)] p-5 transition-all duration-200',
        course.featured
          ? 'border-[var(--pb-brand-border)] shadow-[0_10px_28px_-14px_rgba(26,75,140,0.18)] hover:border-[var(--pb-brand)] hover:shadow-[0_20px_38px_-16px_rgba(26,75,140,0.28)]'
          : 'border-[var(--pb-border)] shadow-[0_6px_18px_-12px_rgba(20,26,36,0.08)] hover:border-[#94B3D8] hover:shadow-[0_18px_36px_-14px_rgba(26,75,140,0.20)]'
      )}
    >
      {/* Top hover sweep bar */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[var(--pb-brand)] via-[#2563EB] to-[#0D9488] transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      {/* Top 16:9 Language / Course Visual */}
      <Link
        to={`/courses/${course.slug}`}
        className="block overflow-hidden rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-canvas)] focus:outline-none"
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
        <span className="rounded-full bg-[var(--pb-brand-tint)] px-3 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--pb-brand-text)]">
          {course.category}
        </span>

        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--pb-ink)] transition-colors group-hover:text-[var(--pb-brand-text)]">
          <Link to={`/courses/${course.slug}`} className="focus:outline-none">
            {course.title}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--pb-muted)]">
          {course.shortDescription}
        </p>
      </div>

      {/* Centered Side-by-Side Buttons */}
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
