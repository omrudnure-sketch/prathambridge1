import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Bot, BrainCircuit, CheckCircle2, Code2, Cpu, Database, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SITE_CONTENT } from '../../data/siteContent'
import { cn } from '../../utils/cn'

const TAB_ICONS = {
  'ai-ml': BrainCircuit,
  'ai-agents': Bot,
  software: Code2,
  'data-science': Database,
  robotics: Cpu,
}

export function PlatformShowcase() {
  const { eyebrow, title, description, tabs } = SITE_CONTENT.platformShowcase
  const [activeTabId, setActiveTabId] = useState(tabs[0].id)

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0]

  return (
    <section className="border-b border-[var(--pb-border)] bg-[var(--pb-surface)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--pb-border-strong)] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--pb-brand-text)]">
              {eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--pb-ink)] sm:text-3xl">
              {title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base">
            {description}
          </p>
        </div>

        {/* Architectural Engineering Workbench (No Neon Gradients or Fake Charts) */}
        <div
          style={{ boxShadow: 'var(--pb-card-shadow)' }}
          className="mt-8 overflow-hidden rounded-2xl border border-[var(--pb-border-strong)] bg-[var(--pb-card)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Track Index Rail */}
            <div className="border-b border-white/10 bg-[#16181D] p-5 text-white lg:col-span-3 lg:border-r lg:border-b-0 lg:p-6">
              <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--pb-brand)] text-white">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold leading-none">Track Explorer</p>
                  <p className="mt-1 font-mono text-[10px] text-slate-400">5 Core Domains</p>
                </div>
              </div>

              <div role="group" aria-label="Select technical domain" className="mt-4 flex flex-wrap gap-1.5 lg:flex-col">
                {tabs.map((tab) => {
                  const Icon = TAB_ICONS[tab.id] || Code2
                  const isSelected = tab.id === activeTabId
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActiveTabId(tab.id)}
                      className={cn(
                        'flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer sm:text-sm',
                        isSelected
                          ? 'bg-white text-[#16181D]'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right Curriculum Detail Workbench */}
            <div className="p-6 sm:p-8 lg:col-span-9">
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--pb-border)] pb-5">
                    <div>
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--pb-teal-ink)]">
                        {activeTab.lectureFormat}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--pb-ink)] sm:text-2xl">
                        {activeTab.focusLabel}
                      </h3>
                    </div>

                    <Link
                      to="/courses"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--pb-border-strong)] bg-[var(--pb-card-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--pb-ink)] transition-colors hover:border-[var(--pb-brand-text)] hover:text-[var(--pb-brand-text)]"
                    >
                      <span>View Related Tracks</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[var(--pb-muted)] sm:text-base">
                    {activeTab.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
                    {/* Authentic Project Deliverables */}
                    <div className="rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] p-5 lg:col-span-7">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--pb-brand-text)]">
                        Applied Build Output · {activeTab.activeBuild}
                      </p>
                      <ul className="mt-3.5 space-y-2.5">
                        {activeTab.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--pb-ink)]">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pb-teal-ink)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Verified Tech Stack List */}
                    <div className="flex flex-col justify-between rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card-subtle)] p-5 lg:col-span-5">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--pb-muted-soft)]">
                          Tools &amp; Technologies Used
                        </p>
                        <div className="mt-3.5 flex flex-wrap gap-2">
                          {activeTab.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--pb-border-strong)] bg-[var(--pb-card)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--pb-ink)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="mt-5 border-t border-[var(--pb-border)] pt-3 text-xs text-[var(--pb-muted-soft)]">
                        Practiced through guided labs, schema reviews, and final project walkthroughs.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
