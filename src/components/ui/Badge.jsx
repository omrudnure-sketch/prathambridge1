import { cn } from '../../utils/cn'

const BADGE_STYLES = {
  default: 'bg-[#E8EEF6] text-[#334155] border-[#D5E0EE]',
  brand: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]',
  teal: 'bg-[#CCFBF1] text-[#0F766E] border-[#99F6E4]',
  navy: 'bg-[#0B1E36] text-white border-[#0B1E36]',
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
