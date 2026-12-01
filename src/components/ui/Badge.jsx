import { cn } from '../../utils/cn'

const BADGE_STYLES = {
  default: 'bg-[#EFECE5] text-[#374151] border-[#DFDBD2]',
  brand: 'bg-[#EBF2FA] text-[#1A4B8C] border-[#C6D8EF]',
  teal: 'bg-[#E6F7F5] text-[#0F766E] border-[#B2E7E0]',
  navy: 'bg-[#141A24] text-white border-[#141A24]',
  amber: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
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
