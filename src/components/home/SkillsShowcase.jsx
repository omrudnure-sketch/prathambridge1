import { motion } from 'framer-motion'
import { ArrowRight, Bot, BrainCircuit, Code2, Cpu, Database } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SITE_CONTENT } from '../../data/siteContent'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { handleCursorSpotlight } from '../../utils/spotlight'
import { cn } from '../../utils/cn'

const DOMAIN_ICONS = [BrainCircuit, Bot, Code2, Database, Cpu]

export function SkillsShowcase() {
  const { eyebrow, title, subtitle, domains } = SITE_CONTENT.skillsShowcase

  return (
    <section id="skills" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={subtitle} />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-6">
          {domains.map((domain, idx) => {
            const Icon = DOMAIN_ICONS[idx] || Code2
            const isTopRow = idx < 2

            return (
              <Reveal
                key={domain.id}
                delay={idx * 0.05}
                className={cn(isTopRow ? 'md:col-span-3' : 'md:col-span-2')}
              >
                <motion.div
                  onPointerMove={handleCursorSpotlight}
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 25 }}
                  style={{ boxShadow: 'var(--pb-card-shadow)' }}
                  className="cursor-spotlight-card group flex h-full flex-col justify-between rounded-[26px] border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 transition-colors hover:border-[var(--pb-brand-border)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] text-[var(--pb-brand-text)] transition-colors group-hover:bg-[var(--pb-brand)] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] tabular-nums text-[var(--pb-muted-soft)]">
                        {domain.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[var(--pb-ink)]">
                      {domain.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--pb-muted)]">
                      {domain.description}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-[var(--pb-border)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {domain.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--pb-ink)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    {domain.recommendedLink && (
                      <Link
                        to={domain.recommendedLink.to}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--pb-brand-text)] hover:underline"
                      >
                        <span>{domain.recommendedLink.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
