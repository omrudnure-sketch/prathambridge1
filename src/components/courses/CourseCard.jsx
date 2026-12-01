import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

export function CourseCard({ course, showApplyButton = true }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={cn(
        'group flex h-full flex-col rounded-2xl border bg-white p-5 transition-all duration-200',
        course.featured
          ? 'border-[#FDBA74] shadow-[0_6px_22px_-12px_rgba(234,88,12,0.16)] hover:border-[#F97316] hover:shadow-[0_14px_30px_-12px_rgba(234,88,12,0.22)]'
          : 'border-[#E2E8F0] shadow-[0_4px_16px_-10px_rgba(15,33,58,0.08)] hover:border-[#93C5FD] hover:shadow-[0_14px_30px_-12px_rgba(15,33,58,0.14)]'
      )}
    >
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
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      {/* Centered Title & Concise Course Details */}
      <div className="mt-5 flex flex-1 flex-col items-center px-1 text-center">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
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

      {/* Centered Side-by-Side Buttons: Enroll Now & Explore Now */}
      <div className="mt-6 flex items-center justify-center gap-3">
        {showApplyButton && (
          <Button
            to={`/contact?course=${encodeURIComponent(course.title)}`}
            variant="primary"
            size="sm"
            className="flex-1 bg-[#C2410C] border-[#C2410C] text-white hover:bg-[#9A3412] hover:border-[#9A3412]"
          >
            Enroll Now
          </Button>
        )}

        <Button
          to={`/courses/${course.slug}`}
          variant="navy"
          size="sm"
          className="flex-1"
        >
          Explore Now
        </Button>
      </div>
    </motion.article>
  )
}
