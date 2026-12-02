import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, FileCheck2 } from 'lucide-react'
import { cn } from '../../utils/cn'

export function ReadinessCarousel({ items }) {
  const prefersReducedMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || paused || items.length <= 1) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, paused, items.length])

  const current = items[active] || items[0]

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-surface)] p-5 sm:p-8"
    >
      {/* Interactive step pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--pb-border)] pb-5">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Career readiness pillars">
          {items.map((item, idx) => {
            const selected = idx === active
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(idx)}
                className={cn(
                  'relative rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  selected
                    ? 'border-[var(--pb-brand)] text-white'
                    : 'border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-muted)] hover:border-[#94B3D8] hover:text-[var(--pb-ink)]'
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="readiness-carousel-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[var(--pb-brand)]"
                  />
                )}
                <span className="relative z-10">
                  0{idx + 1} · {item.title}
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActive((prev) => (prev - 1 + items.length) % items.length)}
            aria-label="Previous readiness module"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-ink)] hover:border-[var(--pb-brand)] hover:text-[var(--pb-brand-text)] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setActive((prev) => (prev + 1) % items.length)}
            aria-label="Next readiness module"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-ink)] hover:border-[var(--pb-brand)] hover:text-[var(--pb-brand-text)] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Sliding spotlight card */}
      <div className="mt-6 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5">
                <span className="rounded-md border border-[var(--pb-teal-border)] bg-[var(--pb-teal-tint)] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--pb-teal-ink)]">
                  {current.status}
                </span>
                <span className="font-display text-xs font-semibold tabular-nums text-[var(--pb-muted-soft)]">
                  Module 0{active + 1} of 0{items.length}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[var(--pb-ink)]">
                {current.title}
              </h3>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base">
                {current.description}
              </p>
            </div>

            <div className="flex items-center justify-center rounded-xl border border-[var(--pb-brand-tint)] bg-gradient-to-br from-[var(--pb-brand-tint)] to-[var(--pb-teal-tint)] p-6 lg:col-span-4">
              <div className="text-center">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#24324C] bg-[#141A24] text-[#5EEAD4]">
                  <FileCheck2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-[var(--pb-eyebrow)]">
                  Structured Outcome
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--pb-ink)]">
                  Verified engineering readiness
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
