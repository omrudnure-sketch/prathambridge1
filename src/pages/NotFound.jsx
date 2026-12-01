import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'

export default function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on PrathamBridge.',
    path: '/404',
  })

  return (
    <PageTransition>
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <Badge variant="default">404 · Route Not Found</Badge>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-[var(--pb-ink)] sm:text-4xl">
          This page does not exist.
        </h1>
        <p className="mt-3 text-base text-[var(--pb-muted)]">
          Check the URL or head back to explore our technical programs and career support pages.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="primary" size="md">
            Back to Home
          </Button>
          <Button to="/courses" variant="secondary" size="md">
            Browse Courses
          </Button>
        </div>
      </section>
    </PageTransition>
  )
}
