import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { CourseCard } from './CourseCard'
import { cn } from '../../utils/cn'

function useVisibleCardsCount() {
  const [count, setCount] = useState(() => {
    if (typeof window === 'undefined') return 3
    if (window.innerWidth >= 1024) return 3
    if (window.innerWidth >= 768) return 2
    return 1
  })

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setCount(3)
      else if (window.innerWidth >= 768) setCount(2)
      else setCount(1)
    }
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return count
}

export function CourseCarousel({ courses, autoPlayInterval = 5200 }) {
  const prefersReducedMotion = useReducedMotion()
  const perPage = useVisibleCardsCount()
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)

  const totalPages = Math.max(1, Math.ceil(courses.length / perPage))
  const safePage = page % totalPages

  const currentItems = useMemo(() => {
    const start = safePage * perPage
    const slice = courses.slice(start, start + perPage)
    if (slice.length < perPage && courses.length >= perPage) {
      return [...slice, ...courses.slice(0, perPage - slice.length)]
    }
    return slice
  }, [courses, safePage, perPage])

  useEffect(() => {
    if (prefersReducedMotion || isPaused || totalPages <= 1) return
    const timer = setInterval(() => {
      setDirection(1)
      setPage((prev) => (prev + 1) % totalPages)
    }, autoPlayInterval)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, isPaused, totalPages, autoPlayInterval])

  const goPrev = () => {
    setDirection(-1)
    setPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  const goNext = () => {
    setDirection(1)
    setPage((prev) => (prev + 1) % totalPages)
  }

  const jumpTo = (targetPage) => {
    setDirection(targetPage > safePage ? 1 : -1)
    setPage(targetPage)
  }

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative"
    >
      {/* Carousel row: Prev button BEFORE cards, Next button AFTER cards */}
      <div className="flex items-center gap-3 sm:gap-4">
        {totalPages > 1 && (
          <motion.button
            type="button"
            onClick={goPrev}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Previous courses slide"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-ink)] shadow-sm transition-colors hover:border-[var(--pb-brand-text)] hover:bg-[var(--pb-brand-tint)] hover:text-[var(--pb-brand-text)] cursor-pointer sm:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.button>
        )}

        {/* Sliding cards viewport */}
        <div className="min-w-0 flex-1 overflow-hidden py-2">
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={`${safePage}-${perPage}-${courses.map((c) => c.slug).join(',')}`}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              drag={totalPages > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) goNext()
                else if (info.offset.x > 60) goPrev()
              }}
              className={cn(
                'grid gap-6',
                perPage === 3 && 'grid-cols-3',
                perPage === 2 && 'grid-cols-2',
                perPage === 1 && 'grid-cols-1'
              )}
            >
              {currentItems.map((course) => (
                <CourseCard key={course.slug} course={course} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <motion.button
            type="button"
            onClick={goNext}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Next courses slide"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-ink)] shadow-sm transition-colors hover:border-[var(--pb-brand-text)] hover:bg-[var(--pb-brand-tint)] hover:text-[var(--pb-brand-text)] cursor-pointer sm:inline-flex"
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        )}
      </div>

      {/* Bottom page status, dots, autoplay & mobile prev/next */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        {totalPages > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous courses slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-ink)] transition-colors hover:border-[var(--pb-brand-text)] hover:text-[var(--pb-brand-text)] cursor-pointer sm:hidden"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const active = idx === safePage
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-label={`Go to course slide ${idx + 1}`}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'h-2 rounded-full transition-all duration-300 cursor-pointer',
                    active
                      ? 'w-8 bg-[var(--pb-brand)]'
                      : 'w-2.5 bg-[var(--pb-border-strong)] hover:bg-[#94A3B8]'
                  )}
                />
              )
            })}
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-semibold text-[var(--pb-brand-text)]">
            {String(safePage + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
          </span>
          <span className="text-xs text-[var(--pb-muted)]">
            · {courses.length} tracks
          </span>
          {totalPages > 1 && (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume carousel autoplay' : 'Pause carousel autoplay'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-muted)] transition-colors hover:border-[var(--pb-brand-text)] hover:text-[var(--pb-brand-text)] cursor-pointer"
            >
              {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          )}
        </div>

        {totalPages > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next courses slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-ink)] transition-colors hover:border-[var(--pb-brand-text)] hover:text-[var(--pb-brand-text)] cursor-pointer sm:hidden"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
