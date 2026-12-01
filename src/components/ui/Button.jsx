import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

const VARIANTS = {
  primary:
    'bg-[#0369A1] text-white border border-[#0369A1] hover:bg-[#075985] hover:border-[#075985] shadow-xs',
  secondary:
    'bg-white text-[#0F172A] border border-[#CBD5E1] hover:border-[#7DD3FC] hover:bg-[#F0F9FF]',
  navy:
    'bg-[#0B1E36] text-white border border-[#0B1E36] hover:bg-[#132E52] shadow-xs',
  teal:
    'bg-[#0F766E] text-white border border-[#0F766E] hover:bg-[#115E59] shadow-xs',
  ghost:
    'bg-transparent text-[#0F172A] border border-transparent hover:bg-[#F1F5F9]',
  outlineLight:
    'bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-white/50',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-sm rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-lg gap-2',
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
