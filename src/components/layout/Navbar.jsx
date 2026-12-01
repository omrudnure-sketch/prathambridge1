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
  const [hoveredPath, setHoveredPath] = useState(null)
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0, active: false })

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

  const activeNavItem = SITE_CONTENT.navigation.find((item) => isRouteActive(item.path))
  const pillTargetPath = hoveredPath || activeNavItem?.path || null

  const handleNavMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setPointerPos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    })
  }

  const handleNavMouseLeave = () => {
    setHoveredPath(null)
    setPointerPos((prev) => ({ ...prev, active: false }))
  }

  return (
    <header
      style={{ backgroundColor: scrolled ? 'var(--pb-nav-glass)' : 'transparent' }}
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled ? 'backdrop-blur-md border-b border-[var(--pb-border)]' : 'border-b border-transparent'
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Logo */}
        <Link
          to="/"
          className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--pb-brand-text)]"
          aria-label="PrathamBridge Home"
        >
          <BrandLogo />
        </Link>

        {/* Center Floating Pill Nav (matching reference proportions + glass hover motion) */}
        <nav
          aria-label="Main navigation"
          onMouseMove={handleNavMouseMove}
          onMouseLeave={handleNavMouseLeave}
          className="glass-pill-track relative hidden items-center gap-1 overflow-hidden rounded-full px-2 py-1.5 md:flex"
        >
          <span
            aria-hidden="true"
            style={{
              opacity: pointerPos.active ? 1 : 0,
              background: `radial-gradient(110px circle at ${pointerPos.x}px ${pointerPos.y}px, rgba(59, 130, 246, 0.16), transparent 72%)`,
            }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          />

          {SITE_CONTENT.navigation.map((item) => {
            const active = isRouteActive(item.path)
            const hasGlassPill = pillTargetPath === item.path
            const isHighlighted = active || hoveredPath === item.path

            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                onMouseEnter={() => setHoveredPath(item.path)}
                onFocus={() => setHoveredPath(item.path)}
                onBlur={() => setHoveredPath(null)}
                className={cn(
                  'group relative z-10 inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200',
                  isHighlighted
                    ? 'text-[var(--pb-ink)]'
                    : 'text-[var(--pb-muted)] hover:text-[var(--pb-ink)]'
                )}
              >
                {hasGlassPill && (
                  <motion.span
                    layoutId="nav-glass-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.78 }}
                    className="glass-pill-capsule absolute inset-0 -z-10 rounded-full"
                  />
                )}
                <span className="transition-transform duration-200 group-hover:-translate-y-[1px]">
                  {item.label}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* Right Theme Toggle & Pill CTA */}
        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggleButton />
          <Button
            to="/contact"
            size="md"
            variant="primary"
            className="group rounded-full px-6"
          >
            Apply Now
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggleButton />
          <button
            type="button"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--pb-border)] bg-[var(--pb-card)] text-[var(--pb-ink)] transition-colors hover:bg-[var(--pb-surface)]"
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
                        'block rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors',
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
                <Button to="/contact" size="md" variant="primary" className="w-full rounded-full">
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
