import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { COURSE_CATEGORIES, COURSES } from '../data/courses'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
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
  const initialCategory = searchParams.get('category')
  const validCategory = COURSE_CATEGORIES.includes(initialCategory)
    ? initialCategory
    : 'All Programs'

  const [selectedCategory, setSelectedCategory] = useState(validCategory)
  const [searchQuery, setSearchQuery] = useState('')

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
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FA] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Badge variant="brand">22 Structured Programs · 5 Domains</Badge>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#171B26] sm:text-4xl lg:text-[2.6rem]">
              Technical Courses Built for Industry Readiness
            </h1>
            <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-[#526075] sm:text-lg">
              Select a domain or search by technology to inspect module outlines, core tools, and
              project pathways. Click <strong>Enroll Now</strong> on any course to pre-fill your
              enquiry.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter & Search Bar + Course Grid */}
      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16">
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
                        ? 'border-[#1D4ED8] text-white'
                        : 'border-[#E2E8F0] bg-[#F6F8FA] text-[#334155] hover:border-[#93C5FD] hover:bg-white'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="course-category-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 -z-0 rounded-full bg-[#1D4ED8]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                )
              })}
            </div>

            {/* Search input */}
            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search course or technology..."
                aria-label="Search courses or technologies"
                className="w-full rounded-xl border border-[#CBD5E1] bg-white py-2.5 pr-9 pl-10 text-sm text-[#171B26] placeholder:text-[#667085] focus:border-[#1D4ED8] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear course search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#667085] hover:text-[#171B26] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-b border-[#E2E8F0] pb-4 text-xs text-[#526075]">
            <span>
              Showing <strong className="text-[#171B26]">{filteredCourses.length}</strong> of{' '}
              {COURSES.length} programs
            </span>
            <span className="hidden sm:inline">
              Module syllabi &amp; schedules clearly noted as structured templates pending batch confirmation
            </span>
          </div>

          {/* Animated Courses Grid */}
          {filteredCourses.length > 0 ? (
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
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 rounded-2xl border border-dashed border-[#CBD5E1] bg-[#FAFBFD] p-12 text-center"
            >
              <h2 className="font-display text-lg font-bold text-[#171B26]">
                No matching courses found
              </h2>
              <p className="mt-2 text-sm text-[#526075]">
                Try clearing your search term or switching back to all program categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  handleCategoryChange('All Programs')
                }}
                className="mt-5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] cursor-pointer"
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
