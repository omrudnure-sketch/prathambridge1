import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import {
  Award,
  Building2,
  ChevronDown,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react'
import { PLACEMENTS_CONTENT } from '../data/placements'
import { buildBreadcrumbSchema, buildFaqSchema } from '../data/seo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useSeoCollector } from '../hooks/useSeoCollector'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal } from '../components/ui/Reveal'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import { ReadinessCarousel } from '../components/placements/ReadinessCarousel'
import { CtaBanner } from '../components/layout/CtaBanner'
import { cn } from '../utils/cn'

export default function Placements() {
  const seoCollector = useSeoCollector()
  const siteUrl = seoCollector?.siteUrl

  const schemas = useMemo(
    () => [
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Placements & Career Support', path: '/placements' },
        ],
        siteUrl
      ),
      buildFaqSchema(PLACEMENTS_CONTENT.faqs),
    ],
    [siteUrl]
  )

  useDocumentMeta({
    exactTitle: 'Career Preparation & Placement Support | PrathamBridge',
    description:
      'See how PrathamBridge prepares college students for engineering interviews via DSA drills, GitHub project reviews, and mock interviews.',
    path: '/placements',
    schemas,
  })

  const [openFaq, setOpenFaq] = useState(0)
  const timelineRef = useRef(null)
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })

  const {
    eyebrow,
    title,
    intro,
    preparationProcess,
    supportPillars,
    verifiedStats,
    hiringPartners,
    studentStories,
    faqs,
  } = PLACEMENTS_CONTENT

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-hero-wash border-b border-[var(--pb-border)] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Badge variant="teal">{eyebrow}</Badge>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-[var(--pb-ink)] sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--pb-muted)] sm:text-lg">
              {intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Interactive Career Readiness Carousel */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Support Framework"
              title="Core Career Preparation Modules"
              description="Cycle through the four readiness stages built into our technical training."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <ReadinessCarousel items={supportPillars} />
          </Reveal>
        </div>
      </section>

      {/* 5-Stage Preparation Process Timeline with scroll-drawn progress line */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Step-by-Step Roadmap"
              title="The Placement Preparation Sequence"
              description="How technical skill is systematically translated into interview readiness."
            />
          </Reveal>

          <div ref={timelineRef} className="relative mt-10 pl-0 sm:pl-6">
            {/* Scroll-linked vertical progress rail */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-0 hidden w-0.5 bg-[var(--pb-border)] sm:block"
            >
              <motion.div
                style={{ scaleY: timelineProgress }}
                className="h-full w-full origin-top bg-gradient-to-b from-[var(--pb-brand)] to-[#0D9488]"
              />
            </div>

            <div className="space-y-4">
              {preparationProcess.map((stage, idx) => (
                <Reveal key={stage.step} delay={idx * 0.05}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.18 }}
                    className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 transition-colors hover:border-[#94B3D8] md:grid-cols-12 md:items-center"
                  >
                    <div className="flex items-center gap-4 md:col-span-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#141A24] border border-[#24324C] font-mono text-sm font-semibold text-white">
                        {stage.step}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[var(--pb-ink)]">{stage.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--pb-muted)] md:col-span-8 md:text-base">
                      {stage.description}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Outcomes, Hiring Partners & Student Stories (Zero Fabrication) */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <SectionHeading
                eyebrow="Transparency & Verification"
                title="Verified Outcomes & Hiring Network"
                description="We publish only verified student statistics, confirmed hiring partners, and authentic graduate experiences—never synthetic figures."
              />
              <Badge variant="teal">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Zero-Fabrication Standard
              </Badge>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Verified Statistics Slot */}
            <Reveal className="rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-canvas)] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[var(--pb-ink)]">
                  Verified Placement Metrics
                </h3>
                <Award className="h-5 w-5 text-[var(--pb-brand-text)]" aria-hidden="true" />
              </div>

              {verifiedStats.length > 0 ? (
                <div className="mt-5 grid grid-cols-2 gap-4">
                  {verifiedStats.map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-4">
                      <p className="font-display text-2xl font-extrabold text-[var(--pb-brand-text)]">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix || ''} />
                      </p>
                      <p className="mt-1 text-xs text-[var(--pb-muted)]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-[var(--pb-border-strong)] bg-[var(--pb-card)] p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--pb-muted-soft)]">
                    Awaiting Verified Cohort Data
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--pb-muted)]">
                    Verified placement rates and role outcomes will be published here once confirmed
                    cohort records are available.
                  </p>
                </div>
              )}
            </Reveal>

            {/* Verified Hiring Partners Slot */}
            <Reveal delay={0.06} className="rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-canvas)] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[var(--pb-ink)]">
                  Hiring Partners
                </h3>
                <Building2 className="h-5 w-5 text-[var(--pb-brand-text)]" aria-hidden="true" />
              </div>

              {hiringPartners.length > 0 ? (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {hiringPartners.map((partner) => (
                    <div
                      key={partner.name}
                      className="flex items-center justify-center rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-3 text-sm font-semibold text-[var(--pb-ink)]"
                    >
                      {partner.name}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-[var(--pb-border-strong)] bg-[var(--pb-card)] p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--pb-muted-soft)]">
                    Verified Employer Directory
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--pb-muted)]">
                    Official partner company names and logos are added strictly upon confirmed
                    recruitment agreements.
                  </p>
                </div>
              )}
            </Reveal>

            {/* Student Stories Slot */}
            <Reveal delay={0.12} className="rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-canvas)] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[var(--pb-ink)]">
                  Student Success Stories
                </h3>
                <MessageSquare className="h-5 w-5 text-[var(--pb-brand-text)]" aria-hidden="true" />
              </div>

              {studentStories.length > 0 ? (
                <div className="mt-5 space-y-3">
                  {studentStories.map((story) => (
                    <blockquote
                      key={story.name}
                      className="rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-4 text-sm text-[var(--pb-muted)]"
                    >
                      <p>“{story.quote}”</p>
                      <footer className="mt-2 text-xs font-semibold text-[var(--pb-ink)]">
                        {story.name} — {story.role}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-[var(--pb-border-strong)] bg-[var(--pb-card)] p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--pb-muted-soft)]">
                    Verified Graduate Voices
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--pb-muted)]">
                    Authentic student feedback and project journeys will appear in this module as
                    graduates share verified reflections.
                  </p>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Career Support FAQs */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Clarity on Career & Placement Preparation"
              align="center"
            />
          </Reveal>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={faq.question}
                  className={cn(
                    'overflow-hidden rounded-xl border bg-[var(--pb-card)] transition-colors',
                    isOpen ? 'border-[#94B3D8]' : 'border-[var(--pb-border)]'
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[var(--pb-canvas)] cursor-pointer"
                  >
                    <span className="font-display text-sm font-bold text-[var(--pb-ink)] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 text-[var(--pb-muted)] transition-transform duration-200',
                        isOpen && 'rotate-180 text-[var(--pb-brand-text)]'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[var(--pb-border)] px-6 py-4 text-sm leading-relaxed text-[var(--pb-muted)]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Prepare With Purpose"
        title="Ready to Build Interview-Grade Projects and Skills?"
        description="Explore our programs or connect with our team to understand how technical training and career preparation work together."
      />
    </PageTransition>
  )
}
