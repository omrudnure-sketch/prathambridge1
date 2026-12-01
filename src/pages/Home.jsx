import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Compass,
  FolderGit2,
  Layers3,
  TerminalSquare,
} from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'
import { COURSES, FEATURED_COURSES } from '../data/courses'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '../components/ui/Reveal'
import { HeroBridgeVisual } from '../components/home/HeroBridgeVisual'
import { DomainMarquee } from '../components/home/DomainMarquee'
import { CourseCarousel } from '../components/courses/CourseCarousel'
import { CtaBanner } from '../components/layout/CtaBanner'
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
  useDocumentMeta({
    title: 'Bridging Campus Learning & Industry Engineering',
    description:
      'PrathamBridge helps college students become industry-ready through structured courses, practical projects, hands-on engineering training, and career preparation.',
    path: '/',
  })

  const [activeStage, setActiveStage] = useState(0)
  const [carouselTab, setCarouselTab] = useState('Featured Tracks')
  const [hoveredTab, setHoveredTab] = useState(null)
  const heroRef = useRef(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const gridY = useTransform(heroScroll, [0, 1], [0, 48])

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
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="bg-hero-wash relative overflow-hidden border-b border-[var(--pb-border)]">
        <motion.div
          aria-hidden="true"
          style={{ y: gridY }}
          className="bg-engineering-grid-soft pointer-events-none absolute inset-0"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Fixed Hero Copy Column */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <Badge variant="brand">
                  <motion.span
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-1.5 w-1.5 rounded-full bg-[var(--pb-brand)]"
                    aria-hidden="true"
                  />
                  {SITE_CONTENT.hero.eyebrow}
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[var(--pb-ink)] sm:text-4xl lg:text-[2.95rem] lg:leading-[1.12]"
              >
                {SITE_CONTENT.hero.headline}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 max-w-xl text-base leading-relaxed text-[var(--pb-muted)] sm:text-lg"
              >
                {SITE_CONTENT.hero.subheadline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <Button to={SITE_CONTENT.hero.primaryCta.to} variant="primary" size="lg" className="group">
                  {SITE_CONTENT.hero.primaryCta.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
                <Button to={SITE_CONTENT.hero.secondaryCta.to} variant="secondary" size="lg">
                  {SITE_CONTENT.hero.secondaryCta.label}
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.3 }}
                className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[var(--pb-border)] pt-5"
              >
                {SITE_CONTENT.hero.corePillars.map((pillar) => (
                  <span key={pillar} className="inline-flex items-center gap-2 text-sm font-medium text-[var(--pb-muted)]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <span>{pillar}</span>
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right Student Image Column */}
            <div className="lg:col-span-6">
              <HeroBridgeVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 1B. CONTINUOUS TRACK TICKER MARQUEE */}
      <DomainMarquee />

      {/* 2. TRUST & INTRODUCTION SECTION */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow={SITE_CONTENT.trustIntro.eyebrow}
                title={SITE_CONTENT.trustIntro.title}
                description={SITE_CONTENT.trustIntro.lead}
              />
            </Reveal>

            <div className="lg:col-span-7">
              <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {SITE_CONTENT.trustIntro.highlights.map((item) => (
                  <StaggerItem key={item.label}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                      className="h-full rounded-xl border border-[var(--pb-border)] bg-gradient-to-b from-[var(--pb-canvas)] to-[var(--pb-card)] p-5 transition-colors hover:border-[#94B3D8] hover:shadow-[0_12px_26px_-14px_rgba(3,105,161,0.2)]"
                    >
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--pb-brand-text)]">
                        {item.label}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--pb-muted)]">{item.text}</p>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED COURSES INTERACTIVE CAROUSEL */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Program Catalogue"
                title="Explore Tracks in Motion"
                description="Swipe or switch categories below—click Enroll Now or Explore Now on any track."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Button to="/courses" variant="secondary" size="md" className="group shrink-0">
                View All 22 Courses
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </Reveal>
          </div>

          {/* Interactive glassmorphism carousel track filter pills */}
          <div
            role="tablist"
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
                  role="tab"
                  aria-selected={active}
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

      {/* 4. LEARNING APPROACH: LEARN -> BUILD -> PRACTICE -> INDUSTRY READY */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={SITE_CONTENT.learningJourney.eyebrow}
              title={SITE_CONTENT.learningJourney.title}
              description={SITE_CONTENT.learningJourney.subtitle}
            />
          </Reveal>

          {/* Animated step progress line (desktop) */}
          <div className="mt-10 hidden lg:block">
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[var(--pb-brand)] via-[#2563EB] to-[#0D9488]"
                animate={{ width: `${((activeStage + 1) / 4) * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            </div>
          </div>

          {/* Interactive 4-stage timeline rail */}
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
                      ? 'border-[var(--pb-brand)] bg-[var(--pb-brand-tint)] shadow-[0_12px_28px_-14px_rgba(3,105,161,0.3)]'
                      : 'border-[var(--pb-border)] bg-[var(--pb-canvas)] hover:border-[#94B3D8] hover:bg-[var(--pb-card)]'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="journey-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[var(--pb-brand)]"
                    />
                  )}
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
                </motion.button>
              )
            })}
          </div>

          {/* Active stage detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-surface)] p-6 sm:p-8"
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
                <div className="rounded-xl border border-[var(--pb-teal-border)] bg-[var(--pb-teal-tint)] p-4 lg:col-span-4">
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

      {/* 5. WHY CHOOSE US (Asymmetric Editorial Bento) */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={SITE_CONTENT.whyChooseUs.eyebrow}
              title={SITE_CONTENT.whyChooseUs.title}
              description={SITE_CONTENT.whyChooseUs.subtitle}
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
            {SITE_CONTENT.whyChooseUs.items.map((item, idx) => {
              const isWide = idx < 2
              const icons = [Layers3, FolderGit2, Code2, Compass, BriefcaseBusiness]
              const Icon = icons[idx] || Layers3

              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.06}
                  className={cn(isWide ? 'md:col-span-3' : 'md:col-span-2')}
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 transition-colors hover:border-[#94B3D8] hover:shadow-[0_14px_30px_-14px_rgba(3,105,161,0.2)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--pb-border)] bg-[var(--pb-brand-tint)] text-[var(--pb-brand-text)] transition-colors group-hover:border-[var(--pb-brand)] group-hover:bg-[var(--pb-brand)] group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--pb-muted-soft)]">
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
        </div>
      </section>

      {/* 6. PLACEMENT & CAREER SUPPORT PREVIEW */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div
              style={{ boxShadow: 'var(--pb-card-shadow)' }}
              className="rounded-2xl border border-[var(--pb-border)] bg-gradient-to-br from-[var(--pb-canvas)] via-[var(--pb-card)] to-[var(--pb-teal-tint)] p-6 sm:p-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10"
            >
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow={SITE_CONTENT.placementPreview.eyebrow}
                  title={SITE_CONTENT.placementPreview.title}
                  description={SITE_CONTENT.placementPreview.description}
                />
                <div className="mt-7">
                  <Button
                    to={SITE_CONTENT.placementPreview.ctaTo}
                    variant="navy"
                    size="md"
                    className="group"
                  >
                    {SITE_CONTENT.placementPreview.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-5 lg:col-span-5 lg:mt-0">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                  Career Readiness Pillars
                </p>
                <StaggerGroup className="mt-4 space-y-3" stagger={0.07}>
                  {SITE_CONTENT.placementPreview.points.map((point) => (
                    <StaggerItem key={point}>
                      <motion.div
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.16 }}
                        className="flex items-start gap-3 rounded-lg border border-[var(--pb-border)] bg-[var(--pb-canvas)] px-3.5 py-2.5 text-sm text-[var(--pb-ink)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pb-brand-text)]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. FINAL CTA BANNER */}
      <CtaBanner />
    </PageTransition>
  )
}
