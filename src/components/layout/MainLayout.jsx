import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { ScrollProgressBar } from '../ui/PageTransition'

export function MainLayout({ children }) {
  return (
    <div className="bg-dotted-canvas flex min-h-screen flex-col bg-[var(--pb-canvas)] text-[var(--pb-ink)] transition-colors duration-500">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--pb-brand)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
