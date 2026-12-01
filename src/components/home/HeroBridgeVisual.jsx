import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function HeroBridgeVisual() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2.5, 2.5]), {
    stiffness: 180,
    damping: 22,
  })
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2.5, -2.5]), {
    stiffness: 180,
    damping: 22,
  })

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, scale: 0.98 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.58, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
      className="relative"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className="group relative overflow-hidden rounded-2xl border border-[#CBE0EE] bg-[#4D778D] shadow-[0_26px_64px_-24px_rgba(11,30,54,0.28)]"
      >
        <div className="aspect-[16/10] w-full overflow-hidden lg:aspect-[14/10]">
          <motion.img
            src="/images/hero-student.jpg"
            alt="College student confident and ready to bridge academic learning with industry engineering skills"
            width={1024}
            height={435}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-[48%_15%]"
          />
        </div>

        {/* Subtle bottom gradient & animated overlay pills */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1E36]/75 via-[#0B1E36]/25 to-transparent"
        />

        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.36 }}
          className="absolute top-4 right-4 hidden rounded-full border border-white/25 bg-[#0B1E36]/75 px-3 py-1 font-mono text-[11px] font-medium text-[#5EEAD4] backdrop-blur-md sm:inline-flex"
        >
          5 Core Domains
        </motion.div>

        <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2.5 sm:right-5 sm:bottom-5 sm:left-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0B1E36]/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" aria-hidden="true" />
            <span>Campus to Industry Ready</span>
          </div>

          <Link
            to="/courses"
            className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0B1E36] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            <span>22 Tracks</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#0369A1]" aria-hidden="true" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}
