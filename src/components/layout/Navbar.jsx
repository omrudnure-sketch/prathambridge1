import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Home as HomeIcon,
  Info,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import { SITE_CONTENT } from '../../data/siteContent'
import { cn } from '../../utils/cn'
import { BrandLogo } from './BrandLogo'
import { Button } from '../ui/Button'
import { ThemeToggleButton } from '../ui/ThemeToggleButton'

const NAV_ICONS = {
  '/': HomeIcon,
  '/about': Info,
  '/courses': BookOpen,
  '/placements': BriefcaseBusiness,
  '/contact': Mail,
}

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

        {/* Cursor-tracking Glassmorphism Pill Navigation on Desktop */}
        <nav
          aria-label="Main navigation"
          onMouseMove={handleNavMouseMove}
          onMouseLeave={handleNavMouseLeave}
          className="glass-pill-track relative hidden items-center gap-1 overflow-hidden rounded-full p-1.5 lg:flex"
        >
          {/* Cursor-following glass refraction highlight */}
          <span
            aria-hidden="true"
            style={{
              opacity: pointerPos.active ? 1 : 0,
              background: `radial-gradient(120px circle at ${pointerPos.x}px ${pointerPos.y}px, rgba(96, 165, 250, 0.22), transparent 72%)`,
            }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          />

          {SITE_CONTENT.navigation.map((item) => {
            const Icon = NAV_ICONS[item.path] || HomeIcon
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
                  'group relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200',
                  isHighlighted
                    ? 'text-[var(--pb-brand-text)]'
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
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110',
                    isHighlighted ? 'text-[var(--pb-brand-text)]' : 'opacity-75'
                  )}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Tablet fallback compact glass pill */}
        <nav
          aria-label="Tablet navigation"
          onMouseLeave={() => setHoveredPath(null)}
          className="glass-pill-track relative hidden items-center gap-0.5 rounded-full p-1 md:flex lg:hidden"
        >
          {SITE_CONTENT.navigation.map((item) => {
            const active = isRouteActive(item.path)
            const hasGlassPill = pillTargetPath === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                onMouseEnter={() => setHoveredPath(item.path)}
                className={cn(
                  'relative z-10 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                  active || hoveredPath === item.path
                    ? 'text-[var(--pb-brand-text)]'
                    : 'text-[var(--pb-muted)]'
                )}
              >
                {hasGlassPill && (
                  <motion.span
                    layoutId="nav-glass-pill-tablet"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="glass-pill-capsule absolute inset-0 -z-10 rounded-full"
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
                const Icon = NAV_ICONS[item.path] || HomeIcon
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
                        'flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                        active
                          ? 'bg-[var(--pb-brand-tint)] text-[var(--pb-brand-text)]'
                          : 'text-[var(--pb-muted)] hover:bg-[var(--pb-surface)] hover:text-[var(--pb-ink)]'
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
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
