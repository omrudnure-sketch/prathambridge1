import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, BookOpen, CheckCircle2, Code2, Cpu, Terminal } from 'lucide-react'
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

function BridgeConnector({ color = '#1D4ED8', bgColor = '#EFF6FF', borderColor = '#BFDBFE' }) {
  return (
    <div className="relative flex h-6 items-center justify-center" aria-hidden="true">
      <svg width="2" height="24" viewBox="0 0 2 24" className="overflow-visible">
        <line x1="1" y1="0" x2="1" y2="24" stroke={borderColor} strokeWidth="2" />
        <motion.line
          x1="1"
          y1="0"
          x2="1"
          y2="24"
          stroke={color}
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        />
      </svg>
      <motion.div
        animate={{ y: [0, 2, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: bgColor, borderColor, color }}
        className="absolute flex h-5 w-5 items-center justify-center rounded-full border shadow-2xs"
      >
        <ArrowDown className="h-3 w-3" />
      </motion.div>
    </div>
  )
}

export function HeroBridgeVisual() {
  const [activeId, setActiveId] = useState('fullstack')
  const active = PATHWAY_SAMPLES.find((item) => item.id === activeId) || PATHWAY_SAMPLES[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-2xl border border-[#DCE4EE] bg-white p-5 shadow-[0_20px_50px_-18px_rgba(15,33,58,0.15)] sm:p-6"
    >
      {/* Top animated accent line */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 right-6 left-6 h-[2.5px] origin-left rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#38BDF8] to-[#0D9488]"
      />

      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
        <div className="flex items-center gap-2.5">
          <motion.span
            whileHover={{ rotate: -6, scale: 1.05 }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F213A] text-white"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </motion.span>
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#526075]">
              Engineering Readiness Model
            </p>
            <p className="font-display text-sm font-bold text-[#171B26]">
              Campus Foundation → Industry Execution
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1D4ED8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
          5 Core Domains
        </span>
      </div>

      {/* Interactive pathway selector */}
      <div
        role="tablist"
        aria-label="Inspect learning track examples"
        className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] p-1"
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
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg border border-[#E2E8F0] bg-white shadow-xs"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="relative z-10 truncate">{track.label}</span>
            </button>
          )
        })}
      </div>

      {/* 3-stage bridge flow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 space-y-1.5"
        >
          <motion.div
            whileHover={{ x: 3 }}
            transition={{ duration: 0.16 }}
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

          <BridgeConnector color="#1D4ED8" bgColor="#EFF6FF" borderColor="#BFDBFE" />

          <motion.div
            whileHover={{ x: 3 }}
            transition={{ duration: 0.16 }}
            className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/75 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#1D4ED8]">
                02 · Guided Build &amp; Practice
              </span>
              <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[#171B26]">{active.practiceBridge}</p>
          </motion.div>

          <BridgeConnector color="#0D9488" bgColor="#F0FDFA" borderColor="#99F6E4" />

          <motion.div
            whileHover={{ x: 3 }}
            transition={{ duration: 0.16 }}
            className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA]/80 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#0F766E]">
                03 · Industry-Ready Outcome
              </span>
              <CheckCircle2 className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[#171B26]">{active.industryOutput}</p>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Matching courses strip */}
      <div className="mt-5 border-t border-[#E2E8F0] pt-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-[#667085]">
          Included Program Tracks
        </p>
        <motion.div
          key={`stacks-${active.id}`}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.04 } },
          }}
          className="mt-2 flex flex-wrap gap-1.5"
        >
          {active.stacks.map((stack) => (
            <motion.span
              key={stack}
              variants={{
                hidden: { opacity: 0, y: 6 },
                visible: { opacity: 1, y: 0 },
              }}
              className="rounded-md border border-[#E2E8F0] bg-[#F6F8FA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#171B26]"
            >
              {stack}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
