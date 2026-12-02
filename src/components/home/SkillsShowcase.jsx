import { SITE_CONTENT } from '../../data/siteContent'
import { SectionHeading } from '../ui/SectionHeading'

export function SkillsShowcase() {
  const { eyebrow, title, subtitle, domains } = SITE_CONTENT.skillsShowcase

  return (
    <section
      id="skills"
      className="border-b border-[var(--pb-border)] bg-[var(--pb-card)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} description={subtitle} />

        {/* Architectural Indexed Ledger (distinct from Course Grid — zero repetitive bento cards) */}
        <div className="mt-10 divide-y divide-[var(--pb-border)] border-y border-[var(--pb-border-strong)]">
          {domains.map((domain, idx) => (
            <div
              key={domain.id}
              className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-mono text-xs font-semibold text-[var(--pb-brand-text)]">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--pb-ink)] sm:text-xl">
                    {domain.title}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--pb-muted-soft)]">
                    {domain.tag.replace(/^0\d\s·\s/, '')}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[var(--pb-muted)] lg:col-span-5">
                {domain.description}
              </p>

              <div className="flex flex-wrap gap-1.5 lg:col-span-3 lg:justify-end">
                {domain.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--pb-ink)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
