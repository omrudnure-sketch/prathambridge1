import { SITE_CONTENT } from '../../data/siteContent'
import { AnimatedCounter } from '../ui/AnimatedCounter'

export function ImpactBento() {
  const { eyebrow, title, description, metrics, cadence } = SITE_CONTENT.impactShowcase

  return (
    <section
      aria-label="Program structure and lecture cadence"
      className="border-b border-[var(--pb-border)] bg-[var(--pb-canvas)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--pb-brand-text)]">
              {eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--pb-ink)] sm:text-3xl">
              {title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base lg:col-span-5">
            {description}
          </p>
        </div>

        {/* Hairline-divided Metric Ledger (replaces generic gradient stat carousel) */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--pb-border)] rounded-2xl border border-[var(--pb-border-strong)] bg-[var(--pb-card)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {metrics.map((metric) => (
            <div key={metric.label} className="p-6 sm:p-7">
              <p className="font-display text-4xl font-bold tracking-tight text-[var(--pb-ink)] sm:text-5xl">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-2 font-display text-sm font-bold text-[var(--pb-brand-text)]">
                {metric.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--pb-muted)]">{metric.detail}</p>
            </div>
          ))}
        </div>

        {/* Lecture & Cohort Structure Strip */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {cadence.map((item) => (
            <div
              key={item.phase}
              className="border-l-2 border-[var(--pb-brand)] pl-4"
            >
              <h3 className="font-display text-sm font-bold text-[var(--pb-ink)]">{item.phase}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--pb-muted)]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
