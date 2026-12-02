import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { PLACEMENTS_CONTENT } from '../../data/placements'
import { SectionHeading } from '../ui/SectionHeading'
import { cn } from '../../utils/cn'

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <section id="faq" className="bg-[var(--pb-canvas)] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Common Questions From Students"
          description="Clear answers on tracks, guided projects, prerequisites, and career preparation."
          align="center"
        />

        <div className="mt-10 divide-y divide-[var(--pb-border)] border-y border-[var(--pb-border-strong)] bg-[var(--pb-card)]">
          {PLACEMENTS_CONTENT.faqs.map((faq, index) => {
            const isOpen = openFaq === index
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[var(--pb-card-subtle)] cursor-pointer"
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
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm leading-relaxed text-[var(--pb-muted)]">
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
  )
}
