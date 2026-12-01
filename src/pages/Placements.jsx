import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  Building2,
  ChevronDown,
  FileCheck2,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react'
import { PLACEMENTS_CONTENT } from '../data/placements'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '../components/ui/Reveal'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import { CtaBanner } from '../components/layout/CtaBanner'
import { cn } from '../utils/cn'

export default function Placements() {
  useDocumentMeta({
    title: 'Placements & Career Support',
    description:
      'Discover how PrathamBridge prepares college students for technical interviews, portfolio presentation, and engineering hiring readiness.',
    path: '/placements',
  })

  const [openFaq, setOpenFaq] = useState(0)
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
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FA] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Badge variant="teal">{eyebrow}</Badge>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-[#171B26] sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#526075] sm:text-lg">
              {intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Career Support Pillars */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Support Framework"
              title="Core Career Preparation Components"
              description="Practical support designed to strengthen every artifact and conversation an employer evaluates."
            />
          </Reveal>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {supportPillars.map((pillar) => (
              <StaggerItem key={pillar.id}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                      {pillar.status}
                    </span>
                    <FileCheck2 className="h-5 w-5 text-[#0D9488]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#171B26]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#526075] sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 5-Stage Preparation Process Timeline */}
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Step-by-Step Roadmap"
              title="The Placement Preparation Sequence"
              description="How technical skill is systematically translated into interview readiness."
            />
          </Reveal>

          <div className="mt-10 space-y-4">
            {preparationProcess.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.05}>
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.18 }}
                  className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#93C5FD] md:grid-cols-12 md:items-center"
                >
                  <div className="flex items-center gap-4 md:col-span-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F213A] font-mono text-sm font-semibold text-white">
                      {stage.step}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#171B26]">{stage.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#526075] md:col-span-8 md:text-base">
                    {stage.description}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Outcomes, Hiring Partners & Student Stories (Zero Fabrication) */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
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
            <Reveal className="rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[#171B26]">
                  Verified Placement Metrics
                </h3>
                <Award className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
              </div>

              {verifiedStats.length > 0 ? (
                <div className="mt-5 grid grid-cols-2 gap-4">
                  {verifiedStats.map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                      <p className="font-display text-2xl font-extrabold text-[#1D4ED8]">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix || ''} />
                      </p>
                      <p className="mt-1 text-xs text-[#526075]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-[#CBD5E1] bg-white p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#667085]">
                    Awaiting Verified Cohort Data
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#526075]">
                    Verified placement rates and role outcomes will be published here once confirmed
                    cohort records are available.
                  </p>
                </div>
              )}
            </Reveal>

            {/* Verified Hiring Partners Slot */}
            <Reveal delay={0.06} className="rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[#171B26]">
                  Hiring Partners
                </h3>
                <Building2 className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
              </div>

              {hiringPartners.length > 0 ? (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {hiringPartners.map((partner) => (
                    <div
                      key={partner.name}
                      className="flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white p-3 text-sm font-semibold text-[#171B26]"
                    >
                      {partner.name}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-[#CBD5E1] bg-white p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#667085]">
                    Verified Employer Directory
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#526075]">
                    Official partner company names and logos are added strictly upon confirmed
                    recruitment agreements.
                  </p>
                </div>
              )}
            </Reveal>

            {/* Student Stories Slot */}
            <Reveal delay={0.12} className="rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[#171B26]">
                  Student Success Stories
                </h3>
                <MessageSquare className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
              </div>

              {studentStories.length > 0 ? (
                <div className="mt-5 space-y-3">
                  {studentStories.map((story) => (
                    <blockquote
                      key={story.name}
                      className="rounded-xl border border-[#E2E8F0] bg-white p-4 text-sm text-[#334155]"
                    >
                      <p>“{story.quote}”</p>
                      <footer className="mt-2 text-xs font-semibold text-[#171B26]">
                        {story.name} — {story.role}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-[#CBD5E1] bg-white p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#667085]">
                    Verified Graduate Voices
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#526075]">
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
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FA] py-16 sm:py-20">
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
                    'overflow-hidden rounded-xl border bg-white transition-colors',
                    isOpen ? 'border-[#93C5FD]' : 'border-[#E2E8F0]'
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[#FAFBFD] cursor-pointer"
                  >
                    <span className="font-display text-sm font-bold text-[#171B26] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 text-[#526075] transition-transform duration-200',
                        isOpen && 'rotate-180 text-[#1D4ED8]'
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
                        <div className="border-t border-[#E2E8F0] px-6 py-4 text-sm leading-relaxed text-[#526075]">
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
