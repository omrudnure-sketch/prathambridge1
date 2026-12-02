import { ArrowRight } from 'lucide-react'
import { SITE_CONTENT } from '../../data/siteContent'
import { Button } from '../ui/Button'

export function CtaBanner({
  eyebrow = SITE_CONTENT.finalCta.eyebrow,
  title = SITE_CONTENT.finalCta.title,
  description = SITE_CONTENT.finalCta.description,
  primaryCta = SITE_CONTENT.finalCta.primaryCta,
  secondaryCta = SITE_CONTENT.finalCta.secondaryCta,
}) {
  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-[#16181D] px-6 py-10 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl border-l-2 border-[#0F766E] pl-5">
            {eyebrow && (
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#2DD4BF]">
                {eyebrow}
              </p>
            )}
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {description}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
            {primaryCta && (
              <Button
                to={primaryCta.to}
                variant="primary"
                size="lg"
                className="bg-white text-[#16181D] border-white hover:bg-slate-100 hover:border-slate-100"
              >
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
            {secondaryCta && (
              <Button to={secondaryCta.to} variant="outlineLight" size="lg">
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
