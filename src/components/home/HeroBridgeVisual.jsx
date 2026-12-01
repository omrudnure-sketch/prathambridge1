import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function HeroBridgeVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="group relative overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#4D778D] shadow-[0_24px_60px_-24px_rgba(15,33,58,0.24)]">
        <div className="aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9] lg:aspect-[2.35/1]">
          <motion.img
            src="/images/hero-student.jpg"
            alt="College student confident and ready to bridge academic learning with industry engineering skills"
            width={1024}
            height={435}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-[54%_15%]"
          />
        </div>

        {/* Subtle bottom scrim & crisp editorial corner tag */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F213A]/65 via-[#0F213A]/20 to-transparent"
        />

        <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 sm:right-6 sm:bottom-5 sm:left-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0F213A]/75 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" aria-hidden="true" />
            <span>From Campus Foundations to Career Confidence</span>
          </div>

          <Link
            to="/courses"
            className="hidden items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0F213A] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white sm:inline-flex"
          >
            <span>22 Career Tracks</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
