import { motion } from 'framer-motion'

export function HeroBridgeVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#F8FAFC] shadow-[0_20px_50px_-20px_rgba(15,33,58,0.16)]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden">
          <img
            src="/images/hero-editorial.jpg"
            alt="Students collaborating on real engineering workflows bridging campus foundations and software systems"
            width={1200}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
