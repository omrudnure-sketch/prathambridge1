import { cn } from '../../utils/cn'

const BADGE_STYLES = {
  default: 'bg-[var(--pb-surface)] text-[var(--pb-muted)] border-[var(--pb-border)]',
  brand: 'bg-[var(--pb-card)] text-[var(--pb-eyebrow)] border-[var(--pb-border)] shadow-2xs',
  teal: 'bg-[var(--pb-teal-tint)] text-[var(--pb-teal-ink)] border-[var(--pb-teal-border)]',
  navy: 'bg-[#141A24] text-white border-[#24324C]',
  amber: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
}

export function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-display text-xs font-semibold tracking-wide',
        BADGE_STYLES[variant] || BADGE_STYLES.default,
        className
      )}
    >
      {children}
    </span>
  )
}
