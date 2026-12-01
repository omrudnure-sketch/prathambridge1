import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { SITE_CONTENT } from '../../data/siteContent'
import { cn } from '../../utils/cn'
import { BrandLogo } from './BrandLogo'
import { Button } from '../ui/Button'
import { ThemeToggleButton } from '../ui/ThemeToggleButton'

export function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [openForPath, setOpenForPath] = useState(null)
  const mobileOpen = openForPath === pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenForPath(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const isRouteActive = (itemPath) => {
    if (itemPath === '/') return pathname === '/'
    return pathname === itemPath || pathname.startsWith(`${itemPath}/`)
  }

  return (
    <header
      style={{ backgroundColor: 'var(--pb-nav-glass)' }}
      className={cn(
        'sticky top-0 z-40 w-full backdrop-blur-md transition-all duration-300',
        scrolled
          ? 'border-b border-[var(--pb-border)] shadow-[0_2px_16px_rgba(20,26,36,0.08)]'
          : 'border-b border-transparent'
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--pb-brand)]"
          aria-label="PrathamBridge Home"
        >
          <BrandLogo />
        </Link>

        {/* Segmented pill navigation on desktop */}
        <nav
          aria-label="Main navigation"
          style={{ backgroundColor: 'var(--pb-nav-pill-bg)' }}
          className="hidden items-center gap-1 rounded-full border border-[var(--pb-border)] p-1 md:flex"
        >
          {SITE_CONTENT.navigation.map((item) => {
            const active = isRouteActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                  active ? 'text-[var(--pb-brand-text)]' : 'text-[var(--pb-muted)] hover:text-[var(--pb-ink)]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[var(--pb-border)] bg-[var(--pb-card)] shadow-2xs"
                  />
                )}
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggleButton />
          <Button to="/contact" size="sm" variant="primary" className="group rounded-full px-5">
            Apply Now
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Button>
        </div>

        {/* Mobile theme toggle + menu trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggleButton />
          <button
            type="button"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-ink)] transition-colors hover:bg-[var(--pb-surface)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--pb-border)] bg-[var(--pb-canvas)] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-4">
              {SITE_CONTENT.navigation.map((item, idx) => {
                const active = isRouteActive(item.path)
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.18, delay: idx * 0.03 }}
                  >
                    <Link
                      to={item.path}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                        active
                          ? 'bg-[var(--pb-brand-tint)] text-[var(--pb-brand-text)]'
                          : 'text-[var(--pb-muted)] hover:bg-[var(--pb-surface)] hover:text-[var(--pb-ink)]'
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              })}
              <div className="mt-3 border-t border-[var(--pb-border)] pt-3">
                <Button to="/contact" size="md" variant="primary" className="w-full">
                  Apply Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
