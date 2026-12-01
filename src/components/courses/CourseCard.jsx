import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCourseTransition } from '../../hooks/useCourseTransition'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

export function CourseCard({ course, showApplyButton = true }) {
  const { openCourse } = useCourseTransition()

  return (
    <motion.article
      data-course-card
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-5 transition-all duration-200',
        course.featured
          ? 'border-[#7DD3FC] shadow-[0_8px_24px_-12px_rgba(3,105,161,0.2)] hover:border-[#0369A1] hover:shadow-[0_18px_36px_-14px_rgba(3,105,161,0.3)]'
          : 'border-[#DDE5F0] shadow-[0_4px_16px_-10px_rgba(11,30,54,0.08)] hover:border-[#38BDF8] hover:shadow-[0_16px_34px_-12px_rgba(3,105,161,0.22)]'
      )}
    >
      {/* Top hover sweep bar */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0369A1] via-[#0EA5E9] to-[#0D9488] transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      {/* Top 16:9 Language / Course Visual */}
      <Link
        to={`/courses/${course.slug}`}
        onClick={(e) => openCourse(course, e)}
        className="block overflow-hidden rounded-xl border border-[#DDE5F0] bg-[#F4F7FB] focus:outline-none"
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
        <span className="rounded-full bg-[#F0F9FF] px-2.5 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-wider text-[#0369A1]">
          {course.category}
        </span>

        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#0369A1]">
          <Link
            to={`/courses/${course.slug}`}
            onClick={(e) => openCourse(course, e)}
            className="focus:outline-none"
          >
            {course.title}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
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
          onClick={(e) => openCourse(course, e)}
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
