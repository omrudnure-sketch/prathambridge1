import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  MessageSquareQuote,
  TerminalSquare,
} from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'
import { COURSES, FEATURED_COURSES } from '../data/courses'
import { buildHomeSchemas } from '../data/seo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useSeoCollector } from '../hooks/useSeoCollector'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal } from '../components/ui/Reveal'
import { PlatformShowcase } from '../components/home/PlatformShowcase'
import { ImpactBento } from '../components/home/ImpactBento'
import { SkillsShowcase } from '../components/home/SkillsShowcase'
import { FaqSection } from '../components/home/FaqSection'
import { CourseCarousel } from '../components/courses/CourseCarousel'
import { EnquiryForm } from '../components/forms/EnquiryForm'
import { cn } from '../utils/cn'

const STAGE_ICONS = [BookOpenCheck, Code2, TerminalSquare, BriefcaseBusiness]

const CAROUSEL_FILTERS = [
  'Featured Tracks',
  'FullStack Development',
  'Frontend & Mobile',
  'Basic Courses',
  'Other Specialized Courses',
]

export default function Home() {
  const seoCollector = useSeoCollector()
  const homeSchemas = useMemo(() => buildHomeSchemas(seoCollector?.siteUrl), [seoCollector?.siteUrl])

  useDocumentMeta({
    exactTitle: 'PrathamBridge | Industry-Ready Engineering Skills for College Students',
    description:
      'Bridge college learning and tech careers through practical training in AI & ML, AI Agents, Software Development, Data Science, Robotics, and live projects.',
    path: '/',
    schemas: homeSchemas,
  })

  const [activeStage, setActiveStage] = useState(0)
  const [carouselTab, setCarouselTab] = useState('Featured Tracks')
  const [hoveredTab, setHoveredTab] = useState(null)

  const currentStage = SITE_CONTENT.learningJourney.stages[activeStage]

  const carouselCourses = useMemo(() => {
    if (carouselTab === 'Featured Tracks') return FEATURED_COURSES
    if (carouselTab === 'Frontend & Mobile') {
      return COURSES.filter(
        (c) => c.category === 'Frontend Development' || c.category === 'Mobile Application'
      )
    }
    return COURSES.filter((c) => c.category === carouselTab)
  }, [carouselTab])

  return (
    <PageTransition>
      {/* 1. EDITORIAL ASYMMETRIC HERO */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-14 sm:py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Typographic Column */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--pb-brand-text)]">
                {SITE_CONTENT.hero.eyebrow}
              </p>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--pb-ink)] leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
                {SITE_CONTENT.hero.headline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--pb-muted)] sm:text-lg">
                {SITE_CONTENT.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  to={SITE_CONTENT.hero.primaryCta.to}
                  variant="primary"
                  size="lg"
                  className="group"
                >
                  {SITE_CONTENT.hero.primaryCta.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
                <Button
                  href={SITE_CONTENT.hero.secondaryCta.to}
                  variant="secondary"
                  size="lg"
                >
                  {SITE_CONTENT.hero.secondaryCta.label}
                </Button>
              </div>

              <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[var(--pb-border-strong)] pt-6 sm:grid-cols-3">
                {SITE_CONTENT.hero.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--pb-muted-soft)]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-display text-sm font-bold text-[var(--pb-ink)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right Grounded Visual Frame (Real Student Portrait, Clean Caption Rule) */}
            <div className="lg:col-span-5">
              <figure
                style={{ boxShadow: 'var(--pb-card-shadow)' }}
                className="overflow-hidden rounded-2xl border border-[var(--pb-border-strong)] bg-[var(--pb-card)] p-2.5"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#4D778D]">
                  <img
                    src="/images/hero-student.jpg"
                    alt="College engineering student preparing for industry careers with PrathamBridge"
                    width={1024}
                    height={435}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-[48%_15%]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-2 pt-3 pb-1 text-xs text-[var(--pb-muted)]">
                  <span>Structured labs in Software, AI, Data &amp; Robotics</span>
                  <span className="font-mono font-semibold text-[var(--pb-brand-text)]">22 Tracks</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL STARTUP PURPOSE & CAMPUS-TO-INDUSTRY BRIDGE LEDGER */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--pb-brand-text)]">
                {SITE_CONTENT.trustIntro.eyebrow}
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[var(--pb-ink)] sm:text-3xl">
                {SITE_CONTENT.trustIntro.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base">
                {SITE_CONTENT.trustIntro.lead}
              </p>
            </Reveal>

            <div className="divide-y divide-[var(--pb-border)] border-y border-[var(--pb-border-strong)] lg:col-span-7">
              {SITE_CONTENT.trustIntro.bridgeRows.map((row) => (
                <div key={row.stage} className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:gap-6">
                  <div className="sm:col-span-3">
                    <h3 className="font-display text-sm font-bold text-[var(--pb-ink)]">{row.stage}</h3>
                  </div>
                  <div className="text-xs leading-relaxed text-[var(--pb-muted-soft)] sm:col-span-4 sm:text-sm">
                    {row.focus}
                  </div>
                  <div className="flex items-start gap-2 text-xs font-medium leading-relaxed text-[var(--pb-ink)] sm:col-span-5 sm:text-sm">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pb-teal-ink)]"
                      aria-hidden="true"
                    />
                    <span>{row.prathamApproach}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE ENGINEERING WORKBENCH */}
      <PlatformShowcase />

      {/* 4. INDUSTRY-FOCUSED LEARNING PROGRAMS CAROUSEL */}
      <section id="programs" className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Program Catalogue"
                title="Industry-Focused Learning Programs"
                description="Filter tracks below — select Enroll Now to apply or Explore Now for module details."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Button to="/courses" variant="secondary" size="md" className="group shrink-0">
                View All 22 Courses
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </Reveal>
          </div>

          <div
            role="group"
            aria-label="Filter home course carousel"
            onMouseLeave={() => setHoveredTab(null)}
            className="glass-pill-track mt-7 inline-flex flex-wrap gap-1 rounded-full p-1.5"
          >
            {CAROUSEL_FILTERS.map((tab) => {
              const active = carouselTab === tab
              const hasGlassPill = (hoveredTab || carouselTab) === tab
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={active}
                  onMouseEnter={() => setHoveredTab(tab)}
                  onClick={() => setCarouselTab(tab)}
                  className={cn(
                    'relative z-10 rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:text-sm',
                    active || hoveredTab === tab
                      ? 'text-[var(--pb-brand-text)]'
                      : 'text-[var(--pb-muted)] hover:text-[var(--pb-ink)]'
                  )}
                >
                  {hasGlassPill && (
                    <motion.span
                      layoutId="home-carousel-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.78 }}
                      className="glass-pill-capsule absolute inset-0 -z-10 rounded-full"
                    />
                  )}
                  <span>{tab}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6">
            <CourseCarousel courses={carouselCourses} />
          </div>
        </div>
      </section>

      {/* 5. INDEXED TECHNICAL SKILLS LEDGER */}
      <SkillsShowcase />

      {/* 6. STRUCTURE & LECTURE CADENCE LEDGER */}
      <ImpactBento />

      {/* 7. 4-STAGE LEARNING METHODOLOGY STEPPER */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={SITE_CONTENT.learningJourney.eyebrow}
              title={SITE_CONTENT.learningJourney.title}
              description={SITE_CONTENT.learningJourney.subtitle}
            />
          </Reveal>

          <div className="mt-9 hidden lg:block">
            <div className="relative h-1 w-full overflow-hidden rounded-full bg-[var(--pb-border)]">
              <motion.div
                className="h-full rounded-full bg-[var(--pb-brand)]"
                animate={{ width: `${((activeStage + 1) / 4) * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONTENT.learningJourney.stages.map((stage, index) => {
              const Icon = STAGE_ICONS[index] || Code2
              const isSelected = activeStage === index
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(index)}
                  className={cn(
                    'flex flex-col rounded-xl border p-5 text-left transition-colors duration-200 cursor-pointer',
                    isSelected
                      ? 'border-[var(--pb-brand)] bg-[var(--pb-card)] shadow-xs'
                      : 'border-[var(--pb-border)] bg-[var(--pb-card-subtle)] hover:border-[var(--pb-border-strong)]'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'font-mono text-xs font-semibold tracking-wider',
                        isSelected ? 'text-[var(--pb-brand-text)]' : 'text-[var(--pb-muted-soft)]'
                      )}
                    >
                      STEP {stage.step}
                    </span>
                    <span
                      className={cn(
                        'inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors',
                        isSelected
                          ? 'border-[var(--pb-brand)] bg-[var(--pb-brand)] text-white'
                          : 'border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-muted)]'
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--pb-ink)]">
                    {stage.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--pb-muted)]">{stage.headline}</p>
                </button>
              )
            })}
          </div>

          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={currentStage.step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 rounded-xl border border-[var(--pb-border-strong)] bg-[var(--pb-card)] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--pb-brand-text)]">
                    Stage {currentStage.step} · {currentStage.name}
                  </p>
                  <h4 className="mt-1.5 font-display text-xl font-bold text-[var(--pb-ink)]">
                    {currentStage.headline}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base">
                    {currentStage.description}
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--pb-teal-border)] bg-[var(--pb-teal-tint)] p-4 lg:col-span-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--pb-teal-ink)]">
                    Student Outcome
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[var(--pb-teal-ink)]">{currentStage.outcome}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 8. CAREER READINESS & VERIFIED VOICES */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Career Preparation Breakdown */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--pb-teal-ink)]">
                {SITE_CONTENT.placementPreview.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--pb-ink)] sm:text-3xl">
                {SITE_CONTENT.placementPreview.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base">
                {SITE_CONTENT.placementPreview.description}
              </p>

              <ul className="mt-6 divide-y divide-[var(--pb-border)] border-y border-[var(--pb-border)]">
                {SITE_CONTENT.placementPreview.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 py-3 text-sm font-medium text-[var(--pb-ink)]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--pb-brand-text)]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Button to={SITE_CONTENT.placementPreview.ctaTo} variant="navy" size="md" className="group">
                  {SITE_CONTENT.placementPreview.ctaLabel}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>

            {/* Right Readiness Focus + Verified-Only Testimonials */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[var(--pb-border-strong)] bg-[var(--pb-card)] p-6">
                <h3 className="font-display text-base font-bold text-[var(--pb-ink)]">
                  {SITE_CONTENT.whyChooseUs.title}
                </h3>
                <div className="mt-4 space-y-4">
                  {SITE_CONTENT.whyChooseUs.items.map((item) => (
                    <div key={item.id} className="border-l-2 border-[var(--pb-brand)] pl-3.5">
                      <p className="text-sm font-semibold text-[var(--pb-ink)]">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--pb-muted)]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-6">
                <div className="flex items-center justify-between">
                  <Badge variant="default">Student Voices</Badge>
                  <MessageSquareQuote className="h-4 w-4 text-[var(--pb-brand-text)]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[var(--pb-ink)]">
                  Verified Testimonials
                </h3>

                {SITE_CONTENT.testimonials.length > 0 ? (
                  <div className="mt-4 space-y-3">
                    {SITE_CONTENT.testimonials.map((t) => (
                      <blockquote
                        key={t.name}
                        className="rounded-lg border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] p-4 text-sm text-[var(--pb-muted)]"
                      >
                        <p>“{t.quote}”</p>
                        <footer className="mt-2 text-xs font-bold text-[var(--pb-ink)]">{t.name}</footer>
                      </blockquote>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-[var(--pb-muted)]">
                    Authentic student reflections and project reviews will be published here once
                    verified cohort feedback is recorded. We publish zero synthetic testimonials.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. STUDENT ENQUIRY & TRACK GUIDANCE */}
      <section id="apply" className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--pb-brand-text)]">
                Student Admissions
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--pb-ink)] sm:text-3xl">
                Apply or Request Track Guidance
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base">
                Select any of our 22 technical programs—or ask for clear guidance matching your
                current college semester and target engineering discipline.
              </p>
              <div className="mt-6 border-t border-[var(--pb-border-strong)] pt-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--pb-brand-text)]">
                  What Happens Next
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--pb-muted)]">
                  Our academic team reviews your background and shares upcoming batch timings,
                  prerequisites, and detailed syllabus pacing.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <FaqSection />
    </PageTransition>
  )
}
