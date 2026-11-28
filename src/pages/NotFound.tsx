import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="text-6xl font-bold text-accent">404</h1>
      <p className="mt-4 text-xl text-cream">Page not found</p>
      <p className="mt-2 text-muted">The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-accent px-6 py-3 text-base font-semibold text-charcoal transition-opacity hover:opacity-90"
      >
        Return home
      </Link>
    </section>
  )
}
