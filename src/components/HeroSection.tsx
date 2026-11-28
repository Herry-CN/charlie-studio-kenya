import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { brand, homepageScenarioOrder, scenarios } from '../content/siteContent'

export function HeroSection() {
  const featured = homepageScenarioOrder.slice(0, 3).map((id) => scenarios[id])

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/site/hero-coordination.jpg"
          alt="Drone and robot dog coordinating on a rooftop"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <span className="mb-6 inline-block text-xs font-semibold uppercase tracking-widest text-accent">
            Security & Inspection Solutions — Kenya
          </span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl">
            {brand.name}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-cream/80 md:text-xl">
            {brand.mission}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-semibold text-charcoal transition-opacity hover:opacity-90"
            >
              Explore scenarios <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-base font-semibold text-cream transition-colors hover:border-accent hover:text-accent"
            >
              Book a demo
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {featured.map((scenario) => (
            <Link
              key={scenario.id}
              to={`/solutions/${scenario.id}`}
              className="group rounded-2xl border border-border bg-charcoal/60 p-6 backdrop-blur transition-colors hover:border-accent/50 hover:bg-charcoal/80"
            >
              <span className="text-xs font-bold text-accent">{scenario.number}</span>
              <h3 className="mt-3 text-lg font-semibold text-cream group-hover:text-accent">
                {scenario.title}
              </h3>
              <p className="mt-2 text-sm text-cream/70">{scenario.subtitle}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
