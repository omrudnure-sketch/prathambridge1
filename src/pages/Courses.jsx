import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, LayoutGrid, List, Search, X } from 'lucide-react'
import { COURSE_CATEGORIES, COURSES } from '../data/courses'
import { useCourseTransition } from '../hooks/useCourseTransition'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { CourseCard } from '../components/courses/CourseCard'
import { CtaBanner } from '../components/layout/CtaBanner'
import { cn } from '../utils/cn'

export default function Courses() {
  useDocumentMeta({
    title: 'Courses & Programs',
    description:
      'Explore all 22 PrathamBridge programs across FullStack Development, Frontend Development, Mobile Application, Basic Courses, and Specialized Tracks.',
    path: '/courses',
  })

  const [searchParams, setSearchParams] = useSearchParams()
  const { openCourse } = useCourseTransition()
  const initialCategory = searchParams.get('category')
  const validCategory = COURSE_CATEGORIES.includes(initialCategory)
    ? initialCategory
    : 'All Programs'

  const [selectedCategory, setSelectedCategory] = useState(validCategory)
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
      <section className="bg-hero-wash border-b border-[#DDE5F0] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Badge variant="brand">22 Structured Programs · 5 Domains</Badge>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.6rem]">
              Technical Courses Built for Industry Readiness
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#475569]">
              Filter by domain or search by technology, then click <strong>Enroll Now</strong> or{' '}
              <strong>Explore Now</strong>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter & Search Bar + Course Grid/List */}
      <section className="border-b border-[#DDE5F0] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Category pills */}
            <div
              role="tablist"
              aria-label="Filter courses by category"
              className="flex flex-wrap gap-2"
            >
              {COURSE_CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(category)}
                    className={cn(
                      'relative rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm',
                      active
                        ? 'border-[#0369A1] text-white'
                        : 'border-[#DDE5F0] bg-[#F4F7FB] text-[#334155] hover:border-[#7DD3FC] hover:bg-white'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="course-category-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 -z-0 rounded-full bg-[#0369A1]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                )
              })}
            </div>

            {/* Search input + Grid/List switcher */}
            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 lg:w-64">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search course or tech..."
                  aria-label="Search courses or technologies"
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white py-2.5 pr-9 pl-10 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0369A1] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear course search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div
                role="group"
                aria-label="Course view layout"
                className="inline-flex rounded-xl border border-[#DDE5F0] bg-[#F4F7FB] p-1"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  aria-label="Grid card view"
                  className={cn(
                    'rounded-lg p-2 transition-colors cursor-pointer',
                    viewMode === 'grid' ? 'bg-white text-[#0369A1] shadow-2xs' : 'text-[#64748B] hover:text-[#0F172A]'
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
                    viewMode === 'list' ? 'bg-white text-[#0369A1] shadow-2xs' : 'text-[#64748B] hover:text-[#0F172A]'
                  )}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-b border-[#DDE5F0] pb-4 text-xs text-[#475569]">
            <span>
              Showing <strong className="text-[#0F172A]">{filteredCourses.length}</strong> of{' '}
              {COURSES.length} courses
            </span>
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
                      data-course-card
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DDE5F0] bg-white p-4 transition-colors hover:border-[#7DD3FC] sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-4">
                        <Link
                          to={`/courses/${course.slug}`}
                          onClick={(e) => openCourse(course, e)}
                          className="hidden h-16 w-28 shrink-0 overflow-hidden rounded-lg border border-[#DDE5F0] sm:block"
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
                          <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-[#0369A1]">
                            {course.category}
                          </span>
                          <h3 className="font-display text-lg font-bold text-[#0F172A]">
                            <Link
                              to={`/courses/${course.slug}`}
                              onClick={(e) => openCourse(course, e)}
                              className="hover:text-[#0369A1]"
                            >
                              {course.title}
                            </Link>
                          </h3>
                          <p className="mt-0.5 text-sm text-[#475569]">{course.shortDescription}</p>
                        </div>
                      </div>

                      <div className="flex w-full shrink-0 items-center gap-2.5 sm:w-auto">
                        <Button
                          to={`/contact?course=${encodeURIComponent(course.title)}`}
                          variant="primary"
                          size="sm"
                          className="flex-1 sm:flex-initial"
                        >
                          Enroll Now
                        </Button>
                        <Button
                          to={`/courses/${course.slug}`}
                          onClick={(e) => openCourse(course, e)}
                          variant="navy"
                          size="sm"
                          className="flex-1 sm:flex-initial"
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
              className="mt-10 rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-12 text-center"
            >
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                No matching courses found
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Try clearing your search term or switching back to all program categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  handleCategoryChange('All Programs')
                }}
                className="mt-5 rounded-lg bg-[#0369A1] px-4 py-2 text-sm font-medium text-white hover:bg-[#075985] cursor-pointer"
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
