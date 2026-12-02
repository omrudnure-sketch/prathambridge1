import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  Info,
  Layers,
  Sparkles,
} from 'lucide-react'
import { COURSES, getCourseBySlug } from '../data/courses'
import {
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildCourseSeoDescription,
  buildCourseSeoTitle,
} from '../data/seo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useSeoCollector } from '../hooks/useSeoCollector'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { NotFoundView } from '../components/ui/NotFoundView'
import { CourseAccordion } from '../components/courses/CourseAccordion'
import { CourseCard } from '../components/courses/CourseCard'

export default function CourseDetail() {
  const { slug } = useParams()
  const course = getCourseBySlug(slug)
  const seoCollector = useSeoCollector()
  const siteUrl = seoCollector?.siteUrl

  const schemas = useMemo(() => {
    if (!course) return []
    return [
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Courses', path: '/courses' },
          { name: course.title, path: `/courses/${course.slug}` },
        ],
        siteUrl
      ),
      buildCourseSchema(course, siteUrl),
    ]
  }, [course, siteUrl])

  useDocumentMeta({
    exactTitle: buildCourseSeoTitle(course),
    description: buildCourseSeoDescription(course),
    path: course ? `/courses/${course.slug}` : `/courses/${slug || 'not-found'}`,
    noindex: !course,
    schemas,
  })

  if (!course) {
    return (
      <PageTransition>
        <NotFoundView
          badge="404 · Course Unavailable"
          title="We could not find that course."
          description="The link may be outdated, or you can browse our full catalogue of 22 programs."
          primaryCta={{ label: 'Browse All Courses', to: '/courses' }}
          secondaryCta={{ label: 'Contact Us', to: '/contact' }}
        />
      </PageTransition>
    )
  }

  // Rotate related picks across category peers and supplement small 2-course categories cleanly
  const sameCategory = COURSES.filter((item) => item.category === course.category)
  const selfIdx = Math.max(
    0,
    sameCategory.findIndex((item) => item.slug === course.slug)
  )
  const peers = sameCategory.filter((item) => item.slug !== course.slug)
  const rotatedPeers = peers.map((_, idx) => peers[(selfIdx + idx) % peers.length])
  const crossPool = COURSES.filter(
    (item) => item.category !== course.category && item.slug !== course.slug
  )
  const globalIdx = Math.max(
    0,
    COURSES.findIndex((item) => item.slug === course.slug)
  )
  const fallbackFill = [
    crossPool[globalIdx % crossPool.length],
    crossPool[(globalIdx + 5) % crossPool.length],
  ].filter(Boolean)

  const relatedCourses = [...rotatedPeers, ...fallbackFill].slice(0, 3)

  return (
    <PageTransition>
      {/* Course Hero Header */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--pb-muted)]">
            <Link to="/courses" className="inline-flex items-center gap-1 hover:text-[var(--pb-brand-text)]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All Courses
            </Link>
            <span aria-hidden="true">/</span>
            <span>{course.category}</span>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[var(--pb-ink)]">{course.title}</span>
          </nav>

          <Reveal>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="brand">{course.category}</Badge>
              {course.isCurriculumPlaceholder && import.meta.env.DEV && (
                <Badge variant="amber">
                  <Info className="h-3 w-3" aria-hidden="true" />
                  DEV Syllabus Template
                </Badge>
              )}
            </div>

            <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-[var(--pb-ink)] sm:text-4xl lg:text-[2.6rem]">
              {course.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--pb-muted)] sm:text-lg">
              {course.overview}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Sidebar */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Main Curriculum Content */}
            <div className="space-y-10 lg:col-span-8">
              {/* Curriculum Notice */}
              {course.isCurriculumPlaceholder && (
                <div className="rounded-xl border border-[var(--pb-brand-border)] bg-[var(--pb-brand-tint)] px-4 py-3 text-xs leading-relaxed text-[var(--pb-ink)]">
                  <strong>Curriculum Overview:</strong> Standard module structure shown below — final
                  cohort schedule and pacing details are confirmed prior to enrollment.
                </div>
              )}

              {/* Technologies Covered */}
              <Reveal>
                <div className="rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--pb-ink)]">
                    <Layers className="h-4 w-4 text-[var(--pb-brand-text)]" aria-hidden="true" />
                    <span>Important Technologies &amp; Concepts Covered</span>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {course.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--pb-border)] bg-[var(--pb-card)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--pb-ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Learning Objectives */}
              <Reveal>
                <div>
                  <h2 className="font-display text-xl font-bold text-[var(--pb-ink)] sm:text-2xl">
                    Learning Objectives
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {course.learningObjectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-3 rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-4 text-sm text-[var(--pb-muted)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                          aria-hidden="true"
                        />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Curriculum Accordion */}
              <Reveal>
                <CourseAccordion
                  modules={course.curriculum}
                  isPlaceholder={course.isCurriculumPlaceholder}
                />
              </Reveal>

              {/* Skills Gained */}
              <Reveal>
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[var(--pb-brand-text)]" aria-hidden="true" />
                    <h2 className="font-display text-xl font-bold text-[var(--pb-ink)]">
                      Skills Students Gain
                    </h2>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {course.skillsGained.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-2.5 rounded-xl border border-[var(--pb-teal-border)] bg-[var(--pb-teal-tint)]/60 px-4 py-3 text-sm font-medium text-[var(--pb-teal-ink)]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Sticky Program Summary & Apply Box */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-5 sm:p-6">
                <div className="mb-5 overflow-hidden rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card)]">
                  <div className="aspect-[16/9] w-full">
                    <img
                      src={course.bannerImage}
                      alt={course.bannerAlt}
                      width={640}
                      height={360}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--pb-brand-text)]">
                  Program Snapshot
                </p>
                <p className="mt-2 font-display text-xl font-bold text-[var(--pb-ink)]">
                  {course.title}
                </p>

                <dl className="mt-5 space-y-4 border-t border-[var(--pb-border)] pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pb-muted)]" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[var(--pb-ink)]">Course Duration</dt>
                      <dd className="text-[var(--pb-muted)]">{course.duration || course.durationDisplay}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pb-muted)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[var(--pb-ink)]">Eligibility</dt>
                      <dd className="text-[var(--pb-muted)]">{course.eligibility}</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 space-y-2.5">
                  <Button
                    to={`/contact?course=${encodeURIComponent(course.title)}`}
                    variant="primary"
                    size="lg"
                    className="w-full group"
                  >
                    Apply Now for This Course
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Button>
                  <Button to="/courses" variant="secondary" size="md" className="w-full">
                    Compare All Courses
                  </Button>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[var(--pb-muted-soft)]">
                  Pre-selects <strong>{course.title}</strong> in your enquiry.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Courses */}
      {relatedCourses.length > 0 && (
        <section className="bg-[var(--pb-surface)] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[var(--pb-ink)]">
              More in {course.category}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedCourses.map((rel) => (
                <CourseCard key={rel.slug} course={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  )
}
