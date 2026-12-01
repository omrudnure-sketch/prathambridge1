import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

const VARIANTS = {
  primary:
    'bg-[#1A4B8C] text-white border border-[#1A4B8C] hover:bg-[#153B6E] hover:border-[#153B6E] shadow-xs',
  secondary:
    'bg-white text-[#141A24] border border-[#D8D3C8] hover:border-[#1A4B8C] hover:bg-[#F4F7FB]',
  navy:
    'bg-[#141A24] text-white border border-[#141A24] hover:bg-[#1F2937] shadow-xs',
  teal:
    'bg-[#0F766E] text-white border border-[#0F766E] hover:bg-[#115E59] shadow-xs',
  ghost:
    'bg-transparent text-[#141A24] border border-transparent hover:bg-[#EFECE5]',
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
