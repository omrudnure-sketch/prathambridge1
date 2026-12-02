import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Info, Users } from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'
import { buildBreadcrumbSchema } from '../data/seo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useSeoCollector } from '../hooks/useSeoCollector'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '../components/ui/Reveal'
import { CtaBanner } from '../components/layout/CtaBanner'

export default function About() {
  const seoCollector = useSeoCollector()
  const siteUrl = seoCollector?.siteUrl

  const schemas = useMemo(
    () => [
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ],
        siteUrl
      ),
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About PrathamBridge',
        description:
          'PrathamBridge bridges campus education and industry engineering through guided software, AI, data, and robotics skill tracks.',
      },
    ],
    [siteUrl]
  )

  useDocumentMeta({
    title: 'About Us',
    description:
      'Learn how PrathamBridge bridges university computer science with practical software, AI, and engineering readiness through hands-on labs and projects.',
    path: '/about',
    schemas,
  })

  const { about } = SITE_CONTENT

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Badge variant="brand">{about.eyebrow}</Badge>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-[var(--pb-ink)] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.14]">
              {about.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--pb-muted)] sm:text-lg">
              {about.intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Company Intro & Startup Story */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--pb-brand-text)]">
                Company Story &amp; Context
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[var(--pb-ink)] sm:text-3xl">
                {about.story.heading}
              </h2>
              {about.story.isPlaceholder && import.meta.env.DEV && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1.5 text-xs font-medium text-[#92400E] dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-200">
                  <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{about.story.badge}</span>
                </div>
              )}
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[var(--pb-muted)]">
                {about.story.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div
                style={{ boxShadow: 'var(--pb-card-shadow)' }}
                className="rounded-2xl border border-[var(--pb-border-strong)] bg-[var(--pb-card)] p-6 sm:p-8"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--pb-brand-text)]">
                  Curriculum Architecture
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[var(--pb-ink)]">
                  Five Engineering Tracks United Under One Progression
                </h3>
                <ul className="mt-5 divide-y divide-[var(--pb-border)] border-y border-[var(--pb-border)] text-sm">
                  <li className="flex items-center justify-between py-3">
                    <span className="font-medium text-[var(--pb-ink)]">AI &amp; Machine Learning</span>
                    <span className="font-mono text-xs text-[var(--pb-muted-soft)]">Python · Models · Evaluation</span>
                  </li>
                  <li className="flex items-center justify-between py-3">
                    <span className="font-medium text-[var(--pb-ink)]">AI Automation &amp; Agents</span>
                    <span className="font-mono text-xs text-[var(--pb-muted-soft)]">Tool APIs · Retrieval · Pipelines</span>
                  </li>
                  <li className="flex items-center justify-between py-3">
                    <span className="font-medium text-[var(--pb-ink)]">Software &amp; Mobile Dev</span>
                    <span className="font-mono text-xs text-[var(--pb-muted-soft)]">FullStack · React · Flutter · DSA</span>
                  </li>
                  <li className="flex items-center justify-between py-3">
                    <span className="font-medium text-[var(--pb-ink)]">Data Science &amp; Analytics</span>
                    <span className="font-mono text-xs text-[var(--pb-muted-soft)]">SQL · Pandas · BI Reporting</span>
                  </li>
                  <li className="flex items-center justify-between py-3">
                    <span className="font-medium text-[var(--pb-ink)]">Robotics &amp; Automation</span>
                    <span className="font-mono text-xs text-[var(--pb-muted-soft)]">C Logic · Sensors · Control Loops</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision Split */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-8 sm:p-10">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--pb-brand-text)]">
                    01 · {about.mission.label}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[var(--pb-ink)]">
                    Practical Skill for Real Engineering Work
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[var(--pb-muted)]">
                    {about.mission.text}
                  </p>
                </div>
                <div className="mt-8 h-1 w-16 rounded-full bg-[var(--pb-brand)]" aria-hidden="true" />
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--pb-border-strong)] bg-[#16181D] p-8 text-white dark:bg-[#11161F] sm:p-10">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#5EEAD4]">
                    02 · {about.vision.label}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    Industry-Standard Readiness Across Campuses
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    {about.vision.text}
                  </p>
                </div>
                <div className="mt-8 h-1 w-16 rounded-full bg-[#0D9488]" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Educational Philosophy */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Principles"
              title={about.philosophy.heading}
              description="Our curriculum design is guided by how engineers actually learn, build, and grow on real teams."
            />
          </Reveal>

          <StaggerGroup className="mt-10 divide-y divide-[var(--pb-border)] rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)]">
            {about.philosophy.principles.map((item, index) => (
              <StaggerItem key={item.title}>
                <div className="grid grid-cols-1 gap-4 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                  <div className="flex items-center gap-4 lg:col-span-5">
                    <span className="font-mono text-sm font-semibold text-[var(--pb-brand-text)]">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[var(--pb-ink)] sm:text-xl">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base lg:col-span-7">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Campus vs Industry Bridge Matrix */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="The Core Shift"
              title={about.bridgeComparison.heading}
              description="Moving students deliberately from academic familiarity to industry execution."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-10 overflow-hidden rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)]">
            <div className="hidden grid-cols-12 border-b border-[var(--pb-border)] bg-[var(--pb-card-subtle)] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--pb-muted)] md:grid">
              <div className="col-span-3">Dimension</div>
              <div className="col-span-4">Typical Campus Exposure</div>
              <div className="col-span-5 text-[var(--pb-brand-text)]">PrathamBridge Industry Approach</div>
            </div>

            <div className="divide-y divide-[var(--pb-border)]">
              {about.bridgeComparison.rows.map((row) => (
                <div
                  key={row.dimension}
                  className="grid grid-cols-1 gap-3 px-6 py-5 md:grid-cols-12 md:items-center md:gap-4"
                >
                  <div className="font-display text-base font-bold text-[var(--pb-ink)] md:col-span-3">
                    {row.dimension}
                  </div>
                  <div className="text-sm text-[var(--pb-muted-soft)] md:col-span-4">
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[var(--pb-muted-soft)] md:hidden">
                      Typical Campus Exposure
                    </span>
                    {row.campus}
                  </div>
                  <div className="flex items-start gap-2 text-sm font-medium text-[var(--pb-ink)] md:col-span-5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                      aria-hidden="true"
                    />
                    <span>{row.industry}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Learning Methodology */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Methodology"
              title="How Training Translates Into Competence"
              description="Every track combines structured conceptual grounding with iterative engineering execution."
            />
          </Reveal>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.methodology.map((item) => (
              <StaggerItem key={item.step}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                  style={{ boxShadow: 'var(--pb-card-shadow)' }}
                  className="h-full rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 transition-colors hover:border-[var(--pb-brand-border)]"
                >
                  <span className="inline-flex rounded-md bg-[var(--pb-brand-tint)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--pb-brand-text)]">
                    Phase {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--pb-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--pb-muted)]">{item.detail}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Team Section (strictly non-fabricated: shows verified profiles only when supplied) */}
      <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            {about.team.members.length > 0 ? (
              <div>
                <SectionHeading
                  eyebrow="Leadership & Mentors"
                  title="The Team Behind the Curriculum"
                />
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {about.team.members.map((member) => (
                    <div
                      key={member.name}
                      className="rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-6"
                    >
                      <h3 className="font-display text-lg font-bold text-[var(--pb-ink)]">
                        {member.name}
                      </h3>
                      <p className="text-sm font-medium text-[var(--pb-brand-text)]">{member.role}</p>
                      <p className="mt-3 text-sm text-[var(--pb-muted)]">{member.bio}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-[var(--pb-border-strong)] bg-[var(--pb-card)] p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--pb-surface)] text-[var(--pb-muted)]">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--pb-ink)]">
                      Academic Mentors &amp; Curriculum Guidance
                    </h3>
                    <p className="mt-1 text-sm text-[var(--pb-muted)]">
                      Faculty and engineering mentor profiles are shared directly during student onboarding and cohort orientation.
                    </p>
                  </div>
                </div>
                {import.meta.env.DEV && <Badge variant="default">DEV Placeholder — Pending Bios</Badge>}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="Explore Programs"
        title="Want to See How Our Tracks Fit Your Degree Timeline?"
        description="Browse our 22 technical programs or send an enquiry to discuss foundational and full-stack learning paths."
      />
    </PageTransition>
  )
}
