import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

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
        className="rounded-3xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-2.5 shadow-[0_26px_64px_-24px_rgba(20,26,36,0.22)] transition-colors duration-500"
      >
        <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#4D778D] lg:aspect-[14/10]">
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
      </motion.div>
    </motion.div>
  )
}
