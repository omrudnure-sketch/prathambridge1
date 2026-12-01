import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { SITE_CONTENT } from '../../data/siteContent'
import { cn } from '../../utils/cn'
import { BrandLogo } from './BrandLogo'
import { Button } from '../ui/Button'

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
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-200',
        scrolled
          ? 'border-b border-[#E4E0D8] bg-[#F9F8F4]/95 backdrop-blur-md shadow-[0_2px_16px_rgba(20,26,36,0.06)]'
          : 'border-b border-transparent bg-[#F9F8F4]/90 backdrop-blur-xs'
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A4B8C]"
          aria-label="PrathamBridge Home"
        >
          <BrandLogo />
        </Link>

        {/* Segmented pill navigation on desktop */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-[#E4E0D8] bg-[#EFECE5]/80 p-1 md:flex"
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
                  active ? 'text-[#1A4B8C]' : 'text-[#4B5563] hover:text-[#141A24]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#E4E0D8] bg-white shadow-2xs"
                  />
                )}
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button to="/contact" size="sm" variant="primary" className="group rounded-full px-5">
            Apply Now
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E0D8] bg-white text-[#141A24] transition-colors hover:bg-[#EFECE5] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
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
            className="overflow-hidden border-t border-[#E4E0D8] bg-[#F9F8F4] md:hidden"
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
                          ? 'bg-[#EBF2FA] text-[#1A4B8C]'
                          : 'text-[#374151] hover:bg-[#EFECE5] hover:text-[#141A24]'
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              })}
              <div className="mt-3 border-t border-[#E4E0D8] pt-3">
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
