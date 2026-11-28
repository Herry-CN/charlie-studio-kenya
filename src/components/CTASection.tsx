import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cta } from '../content/siteContent'

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-charcoal">
      <div className="absolute inset-0 gradient-radial" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            {cta.title}
          </h2>
          <ol className="mt-8 space-y-4 text-left sm:text-center">
            {cta.steps.map((step, index) => (
              <li key={step} className="flex items-start justify-start gap-4 sm:justify-center">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-charcoal">
                  {index + 1}
                </span>
                <span className="text-lg text-cream/90">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-semibold text-charcoal transition-opacity hover:opacity-90"
            >
              Book a demo <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
