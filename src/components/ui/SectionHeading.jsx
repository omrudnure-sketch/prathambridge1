import { cn } from '../../utils/cn'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className,
}) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'font-mono text-xs font-medium uppercase tracking-[0.14em]',
            dark ? 'text-[#5EEAD4]' : 'text-[var(--pb-brand-text)]'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'mt-2.5 font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-[2.15rem] lg:leading-[1.18]',
          dark ? 'text-white' : 'text-[var(--pb-ink)]'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-3.5 text-base leading-relaxed sm:text-lg',
            dark ? 'text-slate-300' : 'text-[var(--pb-muted)]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
