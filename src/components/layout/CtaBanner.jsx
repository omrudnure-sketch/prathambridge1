import { ArrowRight } from 'lucide-react'
import { SITE_CONTENT } from '../../data/siteContent'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

export function CtaBanner({
  eyebrow = SITE_CONTENT.finalCta.eyebrow,
  title = SITE_CONTENT.finalCta.title,
  description = SITE_CONTENT.finalCta.description,
  primaryCta = SITE_CONTENT.finalCta.primaryCta,
  secondaryCta = SITE_CONTENT.finalCta.secondaryCta,
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0F172A] via-[#122038] to-[#0E2B38] px-6 py-12 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />

            <div className="relative max-w-2xl">
              {eyebrow && (
                <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                  {eyebrow}
                </p>
              )}
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">{description}</p>
            </div>

            <div className="relative mt-7 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
              {primaryCta && (
                <Button
                  to={primaryCta.to}
                  variant="primary"
                  size="lg"
                  className="bg-white text-[#0F213A] border-white hover:bg-slate-100 hover:border-slate-100"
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
        </Reveal>
      </div>
    </section>
  )
}
