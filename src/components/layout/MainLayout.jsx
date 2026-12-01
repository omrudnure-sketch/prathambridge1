import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { ScrollProgressBar } from '../ui/PageTransition'

export function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F9F8F4] text-[#141A24]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#1A4B8C] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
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
