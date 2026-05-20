import Link from 'next/link'
import PublicLayout from '@/components/layout/PublicLayout'

export default function NotFound() {
  return (
    <PublicLayout>
      <section className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-8xl font-medium text-border mb-4">404</p>
          <h1 className="font-display text-3xl font-medium text-text-primary mb-3">Page not found</h1>
          <p className="text-text-muted mb-8 max-w-xs mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link href="/" className="btn-primary">Go Home</Link>
        </div>
      </section>
    </PublicLayout>
  )
}
