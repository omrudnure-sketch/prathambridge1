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
      className="rounded-2xl border border-[#E4E0D8] bg-[#EFECE5] p-5 sm:p-8"
    >
      {/* Interactive step pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E0D8] pb-5">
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
                    ? 'border-[#1A4B8C] text-white'
                    : 'border-[#E4E0D8] bg-white text-[#4B5563] hover:border-[#94B3D8] hover:text-[#141A24]'
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="readiness-carousel-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#1A4B8C]"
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E0D8] bg-white text-[#141A24] hover:border-[#1A4B8C] hover:text-[#1A4B8C] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setActive((prev) => (prev + 1) % items.length)}
            aria-label="Next readiness module"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E0D8] bg-white text-[#141A24] hover:border-[#1A4B8C] hover:text-[#1A4B8C] cursor-pointer"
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
            className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#E4E0D8] bg-white p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5">
                <span className="rounded-md bg-[#CCFBF1] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                  {current.status}
                </span>
                <span className="font-mono text-xs text-[#64748B]">
                  Module 0{active + 1} of 0{items.length}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#141A24]">
                {current.title}
              </h3>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                {current.description}
              </p>
            </div>

            <div className="flex items-center justify-center rounded-xl border border-[#EBF2FA] bg-gradient-to-br from-[#EBF2FA] to-[#F0FDFA] p-6 lg:col-span-4">
              <div className="text-center">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#141A24] text-[#5EEAD4]">
                  <FileCheck2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#1A4B8C]">
                  Structured Outcome
                </p>
                <p className="mt-1 text-xs font-medium text-[#141A24]">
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
