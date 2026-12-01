import { cn } from '../../utils/cn'

const BADGE_STYLES = {
  default: 'bg-[#EDF2F7] text-[#334155] border-[#E2E8F0]',
  brand: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  teal: 'bg-[#F0FDFA] text-[#0F766E] border-[#CCFBF1]',
  navy: 'bg-[#0F213A] text-white border-[#0F213A]',
  amber: 'bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]',
}

export function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide',
        BADGE_STYLES[variant] || BADGE_STYLES.default,
        className
      )}
    >
      {children}
    </span>
  )
}
