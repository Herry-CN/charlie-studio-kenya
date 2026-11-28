import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Scenario } from '../content/siteContent'

export function ScenarioCard({ scenario, featured = false }: { scenario: Scenario; featured?: boolean }) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-panel transition-colors hover:border-accent/50 ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-2' : ''
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={scenario.images[0]}
          alt={`${scenario.title} — ${scenario.subtitle}`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
        <span className="absolute left-4 top-4 rounded bg-accent px-2 py-1 text-xs font-bold text-charcoal">
          {scenario.number}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 lg:p-8">
        <h3 className="text-2xl font-semibold tracking-tight">{scenario.title}</h3>
        <p className="mt-2 text-sm font-medium text-accent">{scenario.subtitle}</p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
          {scenario.shortDescription}
        </p>
        <Link
          to={`/solutions/${scenario.id}`}
          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-cream transition-colors hover:text-accent"
          aria-label={`View ${scenario.title} solution`}
        >
          View solution <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
