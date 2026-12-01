import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

const VARIANTS = {
  primary:
    'bg-[var(--pb-brand)] text-white border border-[var(--pb-brand)] hover:bg-[var(--pb-brand-hover)] hover:border-[var(--pb-brand-hover)] shadow-xs',
  secondary:
    'bg-[var(--pb-card)] text-[var(--pb-ink)] border border-[var(--pb-border-strong)] hover:border-[var(--pb-brand-text)] hover:bg-[var(--pb-brand-tint)]',
  navy:
    'bg-[var(--pb-btn-dark-bg)] text-white border border-[var(--pb-btn-dark-border)] hover:bg-[var(--pb-btn-dark-hover)] shadow-xs',
  teal:
    'bg-[#0F766E] text-white border border-[#0F766E] hover:bg-[#115E59] shadow-xs',
  ghost:
    'bg-transparent text-[var(--pb-ink)] border border-transparent hover:bg-[var(--pb-surface)]',
  outlineLight:
    'bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-white/50',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-sm rounded-xl gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3 text-base rounded-xl gap-2',
}

const MotionLink = motion.create(Link)

export function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  disabled = false,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center font-medium transition-colors duration-200 cursor-pointer select-none whitespace-nowrap',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className
  )

  const motionProps = disabled
    ? {}
    : {
        whileHover: { y: -1.5 },
        whileTap: { scale: 0.975 },
        transition: { duration: 0.16, ease: 'easeOut' },
      }

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...motionProps} {...props}>
        {children}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...props}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={classes}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  )
}
