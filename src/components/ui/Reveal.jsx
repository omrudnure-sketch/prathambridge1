import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export function Reveal({
  children,
  delay = 0,
  y = 14,
  className,
  as = 'div',
}) {
  const Component = motion[as] || motion.div

  return (
    <Component
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ '--reveal-y': `${y}px` }}
      className={className}
    >
      {children}
    </Component>
  )
}

export function StaggerGroup({ children, className, stagger = 0.06 }) {
  return (
    <motion.div
      initial={false}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
