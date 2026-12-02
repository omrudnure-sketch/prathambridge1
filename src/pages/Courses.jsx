import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, LayoutGrid, List, Search, X } from 'lucide-react'
import { COURSE_CATEGORIES, COURSES } from '../data/courses'
import { buildCoursesCollectionSchemas } from '../data/seo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useSeoCollector } from '../hooks/useSeoCollector'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { CourseCard } from '../components/courses/CourseCard'
import { CtaBanner } from '../components/layout/CtaBanner'
import { cn } from '../utils/cn'

export default function Courses() {
  const seoCollector = useSeoCollector()
  const schemas = useMemo(
    () => buildCoursesCollectionSchemas(seoCollector?.siteUrl),
    [seoCollector?.siteUrl]
  )

  useDocumentMeta({
    exactTitle: '22 Technical Courses & Career Tracks | PrathamBridge',
    description:
      'Explore 22 industry-focused programs across FullStack, Frontend, Mobile, Basic CS, AI, Data Science, DevOps, Cyber Security, and UI/UX.',
    path: '/courses',
    schemas,
  })

  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category')
  const validCategory = COURSE_CATEGORIES.includes(initialCategory)
    ? initialCategory
    : 'All Programs'

  const [selectedCategory, setSelectedCategory] = useState(validCategory)
  const [hoveredCategory, setHoveredCategory] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState('grid')

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    if (category === 'All Programs') {
      setSearchParams({}, { replace: true })
    } else {
      setSearchParams({ category }, { replace: true })
    }
  }

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return COURSES.filter((course) => {
      const matchesCategory =
        selectedCategory === 'All Programs' || course.category === selectedCategory
      if (!matchesCategory) return false
      if (!q) return true
      return (
        course.title.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.technologies.some((tech) => tech.toLowerCase().includes(q))
      )
    })
  }, [selectedCategory, searchQuery])

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-hero-wash border-b border-[var(--pb-border)] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Badge variant="brand">22 Structured Programs · 5 Domains</Badge>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--pb-ink)] sm:text-4xl lg:text-[2.6rem]">
              Technical Courses Built for Industry Readiness
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--pb-muted)]">
              Filter by domain or search by technology, then click <strong>Enroll Now</strong> or{' '}
              <strong>Explore Now</strong>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter & Search Bar + Course Grid/List */}
      <section className="border-b border-[var(--pb-border)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Filter and Browse All 22 Courses</h2>
          <div className="space-y-5">
            {/* Glassmorphism cursor-tracking category pills */}
            <div
              role="group"
              aria-label="Filter courses by category"
              onMouseLeave={() => setHoveredCategory(null)}
              className="glass-pill-track inline-flex w-fit max-w-full flex-wrap gap-1 rounded-2xl p-1.5 lg:flex-nowrap lg:rounded-full"
            >
              {COURSE_CATEGORIES.map((category) => {
                const active = selectedCategory === category
                const hasGlassPill = (hoveredCategory || selectedCategory) === category
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onMouseEnter={() => setHoveredCategory(category)}
                    onClick={() => handleCategoryChange(category)}
                    className={cn(
                      'relative z-10 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:text-[13px] lg:rounded-full',
                      active || hoveredCategory === category
                        ? 'text-[var(--pb-brand-text)]'
                        : 'text-[var(--pb-muted)] hover:text-[var(--pb-ink)]'
                    )}
                  >
                    {hasGlassPill && (
                      <motion.span
                        layoutId="course-category-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.78 }}
                        className="glass-pill-capsule absolute inset-0 -z-10 rounded-xl lg:rounded-full"
                      />
                    )}
                    <span>{category}</span>
                  </button>
                )
              })}
            </div>

            {/* Course count + Search input + Grid/List switcher */}
            <div className="flex flex-col gap-3.5 border-b border-[var(--pb-border)] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs text-[var(--pb-muted)] tabular-nums">
                Showing <strong className="text-[var(--pb-ink)]">{filteredCourses.length}</strong> of{' '}
                {COURSES.length} courses
              </span>

              <div className="flex items-center gap-2.5">
                <div className="relative flex-1 sm:w-64 lg:w-72">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--pb-muted-soft)]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search course or tech..."
                    aria-label="Search courses or technologies"
                    className="w-full rounded-xl border border-[var(--pb-border-strong)] bg-[var(--pb-card)] py-2 pr-9 pl-10 text-sm text-[var(--pb-ink)] placeholder:text-[var(--pb-muted-soft)] focus:border-[var(--pb-brand)] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear course search"
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--pb-muted-soft)] hover:text-[var(--pb-ink)] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="Course view layout"
                  className="inline-flex rounded-xl border border-[var(--pb-border)] bg-[var(--pb-surface)] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-pressed={viewMode === 'grid'}
                    aria-label="Grid card view"
                    className={cn(
                      'rounded-lg p-2 transition-colors cursor-pointer',
                      viewMode === 'grid' ? 'bg-[var(--pb-card)] text-[var(--pb-brand-text)] shadow-2xs' : 'text-[var(--pb-muted-soft)] hover:text-[var(--pb-ink)]'
                    )}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-pressed={viewMode === 'list'}
                    aria-label="Compact list view"
                    className={cn(
                      'rounded-lg p-2 transition-colors cursor-pointer',
                      viewMode === 'list' ? 'bg-[var(--pb-card)] text-[var(--pb-brand-text)] shadow-2xs' : 'text-[var(--pb-muted-soft)] hover:text-[var(--pb-ink)]'
                    )}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Courses Grid or Compact List */}
          {filteredCourses.length > 0 ? (
            viewMode === 'grid' ? (
              <motion.div
                layout
                className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredCourses.map((course, idx) => (
                    <motion.div
                      key={course.slug}
                      layout
                      initial={{ opacity: 0, scale: 0.96, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{
                        duration: 0.25,
                        delay: Math.min(idx * 0.025, 0.2),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <CourseCard course={course} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div layout className="mt-8 space-y-3">
                <AnimatePresence mode="popLayout">
                  {filteredCourses.map((course) => (
                    <motion.article
                      key={course.slug}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-4 transition-colors hover:border-[#94B3D8] sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-4">
                        <Link
                          to={`/courses/${course.slug}`}
                          className="hidden h-16 w-28 shrink-0 overflow-hidden rounded-lg border border-[var(--pb-border)] sm:block"
                        >
                          <img
                            src={course.bannerImage}
                            alt={course.bannerAlt}
                            width={640}
                            height={360}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </Link>
                        <div>
                          <span className="font-display text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--pb-eyebrow)]">
                            {course.category}
                          </span>
                          <h3 className="font-display text-lg font-bold text-[var(--pb-ink)]">
                            <Link to={`/courses/${course.slug}`} className="hover:text-[var(--pb-brand-text)]">
                              {course.title}
                            </Link>
                          </h3>
                          <p className="mt-0.5 text-sm text-[var(--pb-muted)]">{course.shortDescription}</p>
                        </div>
                      </div>

                      <div className="flex w-full shrink-0 items-center gap-2.5 sm:w-auto">
                        <Button
                          to={`/contact?course=${encodeURIComponent(course.title)}`}
                          variant="primary"
                          size="sm"
                          className="flex-1 rounded-full sm:flex-initial"
                        >
                          Enroll Now
                        </Button>
                        <Button
                          to={`/courses/${course.slug}`}
                          variant="secondary"
                          size="sm"
                          className="flex-1 rounded-full sm:flex-initial"
                        >
                          Explore Now
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            )
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 rounded-2xl border border-dashed border-[var(--pb-border-strong)] bg-[var(--pb-canvas)] p-12 text-center"
            >
              <h2 className="font-display text-lg font-bold text-[var(--pb-ink)]">
                No matching courses found
              </h2>
              <p className="mt-2 text-sm text-[var(--pb-muted)]">
                Try clearing your search term or switching back to all program categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  handleCategoryChange('All Programs')
                }}
                className="mt-5 rounded-lg bg-[var(--pb-brand)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--pb-brand-hover)] cursor-pointer"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow="Need Program Guidance?"
        title="Unsure Which Track Matches Your Current Semester or Goal?"
        description="Tell us your academic background and target role—we will help you pick the right starting track."
        primaryCta={{ label: 'Request Counselling', to: '/contact' }}
        secondaryCta={{ label: 'View Placement Support', to: '/placements' }}
      />
    </PageTransition>
  )
}
