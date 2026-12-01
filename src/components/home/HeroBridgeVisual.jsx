import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Code2, Cpu, Terminal } from 'lucide-react'
import { cn } from '../../utils/cn'

const PATHWAY_SAMPLES = [
  {
    id: 'fullstack',
    label: 'FullStack Engineering',
    icon: Code2,
    campusInput: 'Academic Java / Python / JS Basics',
    practiceBridge: 'REST APIs, RDBMS Modeling & React/Angular UI',
    industryOutput: 'Deployed Full-Stack Capstone & Technical Walkthrough',
    stacks: ['Java FullStack', 'MERN', 'MEAN', 'Python FullStack'],
  },
  {
    id: 'cs-core',
    label: 'CS Core & DSA',
    icon: Terminal,
    campusInput: 'Classroom C / Java Syntax & Theory',
    practiceBridge: 'Algorithmic Complexity, SQL Joins & Problem Drills',
    industryOutput: 'Technical Screening & Coding Interview Fluency',
    stacks: ['C Programming', 'Core Java', 'DSA', 'RDBMS'],
  },
  {
    id: 'specialized',
    label: 'AI, Data & Cloud',
    icon: Cpu,
    campusInput: 'Statistics, Scripting & Networking Concepts',
    practiceBridge: 'ML Evaluation, Docker/CI Pipelines & Security Labs',
    industryOutput: 'Reproducible Models, Dashboards & Deployment Pipelines',
    stacks: ['Data Science & AI', 'Data Analyst', 'DevOps', 'Cyber Security'],
  },
]

export function HeroBridgeVisual() {
  const [activeId, setActiveId] = useState('fullstack')
  const active = PATHWAY_SAMPLES.find((item) => item.id === activeId) || PATHWAY_SAMPLES[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-2xl border border-[#DCE4EE] bg-white p-5 shadow-[0_18px_48px_-18px_rgba(15,33,58,0.14)] sm:p-6"
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0F213A] text-white">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#526075]">
              Engineering Readiness Model
            </p>
            <p className="font-display text-sm font-bold text-[#171B26]">
              Campus Foundation → Industry Execution
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[#CCFBF1] bg-[#F0FDFA] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0F766E]">
          5 Core Domains
        </span>
      </div>

      {/* Interactive pathway selector */}
      <div
        role="tablist"
        aria-label="Inspect learning track examples"
        className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-[#F6F8FA] p-1 border border-[#E2E8F0]"
      >
        {PATHWAY_SAMPLES.map((track) => {
          const Icon = track.icon
          const selected = track.id === activeId
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(track.id)}
              className={cn(
                'relative flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer',
                selected ? 'text-[#1D4ED8]' : 'text-[#526075] hover:text-[#171B26]'
              )}
            >
              {selected && (
                <motion.span
                  layoutId="hero-visual-tab"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-white shadow-xs border border-[#E2E8F0]"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="relative z-10 truncate">{track.label}</span>
            </button>
          )
        })}
      </div>

      {/* 3-stage bridge flow */}
      <div className="mt-5 space-y-3">
        <motion.div
          key={`stage1-${active.id}`}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.22 }}
          className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-4"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
              01 · Starting Point (Campus)
            </span>
            <span className="h-2 w-2 rounded-full bg-slate-400" aria-hidden="true" />
          </div>
          <p className="mt-1.5 text-sm font-semibold text-[#171B26]">{active.campusInput}</p>
        </motion.div>

        <div className="flex justify-center" aria-hidden="true">
          <div className="flex h-5 w-5 items-center justify-center rounded-full border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]">
            <ArrowRight className="h-3 w-3 rotate-90" />
          </div>
        </div>

        <motion.div
          key={`stage2-${active.id}`}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25, delay: 0.04 }}
          className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/65 p-4"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#1D4ED8]">
              02 · Guided Build &amp; Practice
            </span>
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
          </div>
          <p className="mt-1.5 text-sm font-semibold text-[#171B26]">{active.practiceBridge}</p>
        </motion.div>

        <div className="flex justify-center" aria-hidden="true">
          <div className="flex h-5 w-5 items-center justify-center rounded-full border border-[#99F6E4] bg-[#F0FDFA] text-[#0D9488]">
            <ArrowRight className="h-3 w-3 rotate-90" />
          </div>
        </div>

        <motion.div
          key={`stage3-${active.id}`}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.28, delay: 0.08 }}
          className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA]/70 p-4"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#0F766E]">
              03 · Industry-Ready Outcome
            </span>
            <span className="h-2 w-2 rounded-full bg-[#0D9488]" aria-hidden="true" />
          </div>
          <p className="mt-1.5 text-sm font-semibold text-[#171B26]">{active.industryOutput}</p>
        </motion.div>
      </div>

      {/* Matching courses strip */}
      <div className="mt-5 border-t border-[#E2E8F0] pt-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-[#667085]">
          Included Program Tracks
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {active.stacks.map((stack) => (
            <span
              key={stack}
              className="rounded-md border border-[#E2E8F0] bg-[#F6F8FA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#171B26]"
            >
              {stack}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
