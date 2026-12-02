import { useMemo, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Compass,
  FolderGit2,
  Layers3,
  MessageSquareQuote,
  Sparkles,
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
import { Reveal, StaggerGroup, StaggerItem } from '../components/ui/Reveal'
import { PlatformShowcase } from '../components/home/PlatformShowcase'
import { KineticMarquee } from '../components/home/KineticMarquee'
import { ImpactBento } from '../components/home/ImpactBento'
import { SkillsShowcase } from '../components/home/SkillsShowcase'
import { FaqSection } from '../components/home/FaqSection'
import { CourseCarousel } from '../components/courses/CourseCarousel'
import { EnquiryForm } from '../components/forms/EnquiryForm'
import { handleCursorSpotlight } from '../utils/spotlight'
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
    exactTitle: 'Prathambridge | Practical Tech & Engineering Skills',
    description:
      'Bridge campus learning and tech careers through applied projects in AI & ML, AI Agents, Software Development, Data Science, and Robotics.',
    path: '/',
    schemas: homeSchemas,
  })

  const [activeStage, setActiveStage] = useState(0)
  const [carouselTab, setCarouselTab] = useState('Featured Tracks')
  const [hoveredTab, setHoveredTab] = useState(null)

  const prefersReducedMotion = useReducedMotion()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 24, mass: 0.6 })
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 24, mass: 0.6 })

  const ringX = useTransform(smoothX, [-0.5, 0.5], [-16, 16])
  const ringY = useTransform(smoothY, [-0.5, 0.5], [-12, 12])
  const pill1X = useTransform(smoothX, [-0.5, 0.5], [-7, 7])
  const pill1Y = useTransform(smoothY, [-0.5, 0.5], [-5, 5])
  const pill1Rotate = useTransform(smoothX, [-0.5, 0.5], [-4, 4])
  const pill2X = useTransform(smoothX, [-0.5, 0.5], [7, -7])
  const pill2Y = useTransform(smoothY, [-0.5, 0.5], [5, -5])
  const pill2Rotate = useTransform(smoothX, [-0.5, 0.5], [5, -5])

  const handleHeroPointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const handleHeroPointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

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
      {/* 1. CENTERED HERO SECTION (Reference 00:00 - 00:09) */}
      <section
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="bg-hero-wash relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
      >
        {/* Faint concentric architectural rings behind Hero headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { x: ringX, y: ringY }}
            initial={prefersReducedMotion ? false : { opacity: 0.25, scale: 0.78 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="h-[340px] w-[340px] rounded-full border border-[var(--pb-border)] opacity-55 sm:h-[460px] sm:w-[460px]" />
            <div className="absolute inset-[-70px] rounded-full border border-[var(--pb-border)] opacity-35" />
          </motion.div>
        </div>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 1, y: -16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--pb-border)] bg-[var(--pb-card)] px-4 py-1.5 text-xs font-medium text-[var(--pb-ink)] shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--pb-ink)]" aria-hidden="true" />
              {SITE_CONTENT.hero.eyebrow}
            </span>
          </motion.div>

          {/* Expressive Two-Line Display Headline with Inline Animated UI Pills */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 1, y: 34, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 font-display text-[2.45rem] font-semibold tracking-[-0.04em] text-[var(--pb-ink)] leading-[1.08] sm:text-6xl lg:text-[4.85rem]"
          >
            <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
              <span>{SITE_CONTENT.hero.headlineLine1Start}</span>{' '}
              <motion.span
                aria-hidden="true"
                style={
                  prefersReducedMotion
                    ? undefined
                    : { x: pill1X, y: pill1Y, rotate: pill1Rotate }
                }
                initial={prefersReducedMotion ? false : { scale: 0.68, rotate: -8 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.14 }}
                className="inline-flex h-10 w-20 items-center justify-center gap-1 rounded-full border border-[var(--pb-border)] bg-[var(--pb-card)] px-2.5 shadow-md sm:h-13 sm:w-28"
              >
                <span className="h-3 w-1.5 rounded-full bg-[#22D3EE]" />
                <span className="h-5 w-1.5 rounded-full bg-[#3B82F6]" />
                <span className="h-7 w-1.5 rounded-full bg-[#6366F1]" />
                <span className="h-4 w-1.5 rounded-full bg-[#0D9488]" />
                <span className="h-6 w-1.5 rounded-full bg-[#38BDF8]" />
              </motion.span>{' '}
              <span>{SITE_CONTENT.hero.headlineLine1End}</span>
            </span>{' '}

            <span className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:mt-2 sm:gap-x-4">
              <span>{SITE_CONTENT.hero.headlineLine2Start}</span>{' '}
              <motion.span
                aria-hidden="true"
                style={
                  prefersReducedMotion
                    ? undefined
                    : { x: pill2X, y: pill2Y, rotate: pill2Rotate }
                }
                initial={prefersReducedMotion ? false : { scale: 0.68, rotate: 10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.22 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#06B6D4] via-[#2563EB] to-[#6366F1] text-white shadow-lg sm:h-14 sm:w-14"
              >
                <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
              </motion.span>{' '}
              <span>{SITE_CONTENT.hero.headlineLine2End}</span>
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 1, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.64, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--pb-muted)] sm:text-lg"
          >
            {SITE_CONTENT.hero.subheadline}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 1, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Button
              to={SITE_CONTENT.hero.primaryCta.to}
              variant="secondary"
              size="lg"
              className="rounded-full px-7"
            >
              {SITE_CONTENT.hero.primaryCta.label}
            </Button>
            <Button
              href="#apply"
              variant="primary"
              size="lg"
              className="group rounded-full px-7"
            >
              Apply Now
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. GRADIENT-FRAMED INTERACTIVE LEARNING WORKSPACE (Reference 00:10 - 00:12) */}
      <PlatformShowcase />

      {/* 3. INTRODUCTION SECTION WITH FLOATING CHIPS & STUDENT PHOTO (Reference 00:13 - 00:16) */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div
          style={{ boxShadow: 'var(--pb-card-shadow)' }}
          className="mx-auto max-w-7xl rounded-[32px] border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 sm:p-10 lg:p-14"
        >
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] px-3.5 py-1 text-xs font-medium text-[var(--pb-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--pb-ink)]" aria-hidden="true" />
              {SITE_CONTENT.trustIntro.eyebrow}
            </span>

            <h2 className="mt-6 max-w-4xl font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--pb-ink)] leading-[1.14] sm:text-4xl lg:text-[3.1rem]">
              {SITE_CONTENT.trustIntro.title}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Highlights */}
            <div className="space-y-6 lg:col-span-6">
              <Reveal delay={0.08}>
                <h3 className="font-display text-2xl font-medium tracking-tight text-[var(--pb-muted)] sm:text-3xl">
                  {SITE_CONTENT.trustIntro.subheadline}
                </h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-[var(--pb-muted)]">
                  {SITE_CONTENT.trustIntro.lead}
                </p>
              </Reveal>

              <StaggerGroup className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {SITE_CONTENT.trustIntro.highlights.map((item) => (
                  <StaggerItem key={item.label}>
                    <div className="h-full rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] p-4">
                      <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--pb-eyebrow)]">
                        {item.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--pb-muted)]">
                        {item.text}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            {/* Right Student Visual with Floating Pill Badges */}
            <div className="relative lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="overflow-hidden rounded-[26px] border border-[var(--pb-border)] bg-[#4D778D]">
                  <div className="aspect-[16/10] w-full">
                    <img
                      src="/images/hero-student.jpg"
                      alt="College student confident and ready for industry engineering"
                      width={1024}
                      height={435}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[48%_15%]"
                    />
                  </div>
                </div>

                {/* Floating white pill cards overlapping left edge matching reference 00:14-00:15 */}
                <div className="mt-4 flex flex-wrap gap-3 lg:mt-0 lg:flex-col lg:gap-2.5 lg:absolute lg:top-6 lg:-left-10">
                  {SITE_CONTENT.trustIntro.floatingPills.map((pill, i) => (
                    <motion.div
                      key={pill.label}
                      animate={{ y: [0, i % 2 === 0 ? -4 : 4, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex items-center gap-3 rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] px-4 py-2.5 shadow-lg"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--pb-brand-tint)] text-[var(--pb-brand-text)]">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-xs font-bold text-[var(--pb-ink)]">
                          {pill.label}
                        </p>
                        <p className="text-[11px] text-[var(--pb-muted-soft)]">{pill.detail}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KINETIC TYPOGRAPHY MARQUEE STRIP (Reference 00:17) */}
      <KineticMarquee />

      {/* 5. INTERACTIVE METRICS & STUDIO BENTO (Reference 00:18 - 00:21) */}
      <ImpactBento />

      {/* 6. INDUSTRY-FOCUSED LEARNING PROGRAMS CAROUSEL */}
      <section id="programs" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Program Catalogue"
                title="Industry-Focused Learning Programs"
                description="Filter tracks below—click Enroll Now to apply or Explore Now for the syllabus."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Button to="/courses" variant="secondary" size="md" className="group shrink-0 rounded-full px-6">
                View All 22 Courses
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </Reveal>
          </div>

          <div
            role="group"
            aria-label="Filter home course carousel"
            onMouseLeave={() => setHoveredTab(null)}
            className="glass-pill-track mt-7 inline-flex w-fit max-w-full flex-wrap gap-1 rounded-2xl p-1.5 lg:flex-nowrap lg:rounded-full"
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
                    'relative z-10 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:px-4 sm:text-[13px] lg:rounded-full',
                    active || hoveredTab === tab
                      ? 'text-[var(--pb-brand-text)]'
                      : 'text-[var(--pb-muted)] hover:text-[var(--pb-ink)]'
                  )}
                >
                  {hasGlassPill && (
                    <motion.span
                      layoutId="home-carousel-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.78 }}
                      className="glass-pill-capsule absolute inset-0 -z-10 rounded-xl lg:rounded-full"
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

      {/* 7. SKILLS & TECHNOLOGY SHOWCASE */}
      <SkillsShowcase />

      {/* 8. LEARNING METHODOLOGY & PROCESS */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div
          style={{ boxShadow: 'var(--pb-card-shadow)' }}
          className="mx-auto max-w-7xl rounded-[32px] border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 sm:p-10 lg:p-14"
        >
          <Reveal>
            <SectionHeading
              eyebrow={SITE_CONTENT.learningJourney.eyebrow}
              title={SITE_CONTENT.learningJourney.title}
              description={SITE_CONTENT.learningJourney.subtitle}
            />
          </Reveal>

          <div className="mt-10 hidden lg:block">
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--pb-surface)]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#06B6D4] via-[#2563EB] to-[#6366F1]"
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
                <motion.button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(index)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.985 }}
                  className={cn(
                    'group relative flex flex-col rounded-2xl border p-5 text-left transition-colors duration-200 cursor-pointer',
                    isSelected
                      ? 'border-[var(--pb-brand-border)] bg-[var(--pb-brand-tint)]'
                      : 'border-[var(--pb-border)] bg-[var(--pb-card-subtle)] hover:border-[var(--pb-brand-border)]'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'font-display text-xs font-bold tracking-wide tabular-nums',
                        isSelected ? 'text-[var(--pb-brand-text)]' : 'text-[var(--pb-muted-soft)]'
                      )}
                    >
                      STEP {stage.step}
                    </span>
                    <span
                      className={cn(
                        'inline-flex h-8 w-8 items-center justify-center rounded-xl border transition-colors',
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
                </motion.button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.12em] tabular-nums text-[var(--pb-eyebrow)]">
                    Stage {currentStage.step} · {currentStage.name}
                  </p>
                  <h4 className="mt-1.5 font-display text-xl font-bold text-[var(--pb-ink)]">
                    {currentStage.headline}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base">
                    {currentStage.description}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--pb-teal-border)] bg-[var(--pb-teal-tint)] p-4 lg:col-span-4">
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--pb-teal-ink)]">
                    Student Outcome
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[var(--pb-teal-ink)]">{currentStage.outcome}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 9. INDUSTRY-ORIENTED OPPORTUNITIES & PLACEMENT SUPPORT */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow={SITE_CONTENT.whyChooseUs.eyebrow}
              title={SITE_CONTENT.whyChooseUs.title}
              description={SITE_CONTENT.whyChooseUs.subtitle}
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
            {SITE_CONTENT.whyChooseUs.items.map((item, idx) => {
              const isWide = idx < 2
              const icons = [Layers3, FolderGit2, Code2, Compass, BriefcaseBusiness]
              const Icon = icons[idx] || Layers3

              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.05}
                  className={cn(isWide ? 'md:col-span-3' : 'md:col-span-2')}
                >
                  <motion.div
                    onPointerMove={handleCursorSpotlight}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 25 }}
                    style={{ boxShadow: 'var(--pb-card-shadow)' }}
                    className="cursor-spotlight-card group flex h-full flex-col justify-between rounded-[26px] border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 transition-colors hover:border-[var(--pb-brand-border)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--pb-border)] bg-[var(--pb-brand-tint)] text-[var(--pb-brand-text)] transition-colors group-hover:bg-[var(--pb-brand)] group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--pb-muted-soft)]">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold text-[var(--pb-ink)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--pb-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              )
            })}
          </div>

          {/* 10. TESTIMONIALS (Verified-only) + PLACEMENT PREVIEW */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div
                style={{ boxShadow: 'var(--pb-card-shadow)' }}
                className="flex h-full flex-col justify-between rounded-[28px] border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 sm:p-8"
              >
                <div>
                  <Badge variant="teal">Career Support</Badge>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[var(--pb-ink)]">
                    {SITE_CONTENT.placementPreview.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base">
                    {SITE_CONTENT.placementPreview.description}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {SITE_CONTENT.placementPreview.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] px-3.5 py-2.5 text-xs font-medium text-[var(--pb-ink)] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pb-brand-text)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Button
                    to={SITE_CONTENT.placementPreview.ctaTo}
                    variant="navy"
                    size="md"
                    className="group rounded-full px-6"
                  >
                    {SITE_CONTENT.placementPreview.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div
                style={{ boxShadow: 'var(--pb-card-shadow)' }}
                className="flex h-full flex-col justify-between rounded-[28px] border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Badge variant="default">Student Voices</Badge>
                    <MessageSquareQuote className="h-5 w-5 text-[var(--pb-brand-text)]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--pb-ink)]">
                    Verified Testimonials
                  </h3>

                  {SITE_CONTENT.testimonials.length > 0 ? (
                    <div className="mt-4 space-y-3">
                      {SITE_CONTENT.testimonials.map((t) => (
                        <blockquote
                          key={t.name}
                          className="rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] p-4 text-sm text-[var(--pb-muted)]"
                        >
                          <p>“{t.quote}”</p>
                          <footer className="mt-2 text-xs font-bold text-[var(--pb-ink)]">
                            {t.name}
                          </footer>
                        </blockquote>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-5 rounded-2xl border border-dashed border-[var(--pb-border-strong)] bg-[var(--pb-card-subtle)] p-6">
                      <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--pb-muted-soft)]">
                        Verified Cohort Feedback Pending
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--pb-muted)]">
                        Authentic student stories and verified feedback will appear here once shared by
                        enrolled learners. We never display synthetic reviews.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11. STUDENT ENQUIRY / APPLICATION SECTION */}
      <section id="apply" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5">
              <Badge variant="brand">Student Admissions</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--pb-ink)] sm:text-4xl">
                Apply or Request Track Guidance
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-[var(--pb-muted)]">
                Select any of our 22 technical programs—or ask for help picking between AI &amp; ML,
                AI Agents, FullStack Software, Data Science, or Robotics.
              </p>
              <div className="mt-6 space-y-3 rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-5">
                <p className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[var(--pb-eyebrow)]">
                  What Happens Next
                </p>
                <p className="text-sm text-[var(--pb-muted)]">
                  We review your college background and target role, then share upcoming batch
                  schedules and syllabus details.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <EnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 12. FAQ SECTION */}
      <FaqSection />
    </PageTransition>
  )
}
