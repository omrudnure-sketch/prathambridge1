import { motion, useReducedMotion } from 'framer-motion'
import { Badge } from './Badge'
import { Button } from './Button'

export function NotFoundView({
  badge = '404 · Page Not Found',
  title = 'This page does not exist.',
  description = 'Check the URL or head back to explore our technical courses and career pathways.',
  primaryCta = { label: 'Back to Home', to: '/' },
  secondaryCta = { label: 'Browse Courses', to: '/courses' },
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[300px] overflow-hidden rounded-3xl border border-[var(--pb-border)] bg-white p-3 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.22)] sm:max-w-[340px]"
      >
        <div className="aspect-square w-full overflow-hidden rounded-2xl bg-white">
          <video
            src="/media/error-404.webm"
            autoPlay={!prefersReducedMotion}
            loop
            muted
            playsInline
            aria-label="404 illustration showing a student taking a break at a desk"
            className="h-full w-full object-contain"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, delay: 0.12 }}
        className="mt-7"
      >
        <Badge variant="brand">{badge}</Badge>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-[var(--pb-ink)] sm:text-4xl">
          {title}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-base text-[var(--pb-muted)]">{description}</p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {primaryCta && (
            <Button to={primaryCta.to} variant="primary" size="md">
              {primaryCta.label}
            </Button>
          )}
          {secondaryCta && (
            <Button to={secondaryCta.to} variant="secondary" size="md">
              {secondaryCta.label}
            </Button>
          )}
        </div>
      </motion.div>
    </section>
  )
}
