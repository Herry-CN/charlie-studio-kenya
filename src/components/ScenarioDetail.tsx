import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import type { Scenario } from '../content/siteContent'
import { homepageScenarioOrder, scenarios, videos } from '../content/siteContent'
import { SectionHeader } from './SectionHeader'
import { VideoCard } from './VideoCard'

export function ScenarioDetail({ scenario }: { scenario: Scenario }) {
  const ids = homepageScenarioOrder
  const currentIndex = ids.indexOf(scenario.id)
  const prevId = currentIndex > 0 ? ids[currentIndex - 1] : null
  const nextId = currentIndex < ids.length - 1 ? ids[currentIndex + 1] : null

  return (
    <article className="bg-charcoal">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={scenario.images[0]}
            alt={scenario.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 text-sm font-medium text-cream/70 hover:text-accent"
          >
            <ArrowLeft size={16} aria-hidden="true" /> All solutions
          </Link>
          <div className="mt-6 max-w-3xl">
            <span className="text-xs font-bold text-accent">{scenario.number}</span>
            <h1 className="mt-2 text-balance break-words text-4xl font-semibold tracking-tight text-cream md:text-5xl lg:text-6xl">
              {scenario.title}
            </h1>
            <p className="mt-4 text-lg text-cream/80 md:text-xl">
              {scenario.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Background / pain / value */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader title="Background & customer pain" />
            <p className="mt-6 leading-relaxed text-cream/80">{scenario.background}</p>
            <ul className="mt-6 space-y-3">
              {scenario.painPoints.map((point) => (
                <li key={point} className="flex gap-3 text-cream/80">
                  <CheckCircle2 size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span className="min-w-0 break-words">{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader title="What the equipment does" />
            <p className="mt-6 leading-relaxed text-cream/80">{scenario.equipmentRole}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {scenario.value.map((v) => (
                <div
                  key={v}
                  className="rounded-xl border border-border bg-panel p-4 text-sm leading-relaxed text-cream/90 break-words"
                >
                  {v}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Equipment specs */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader title="Equipment for this scene" />
              <p className="mt-6 leading-relaxed text-cream/80">
                {scenario.equipment.description}
              </p>
              <p className="mt-6 leading-relaxed text-cream/80">
                <span className="font-semibold text-cream">Why it fits: </span>
                {scenario.equipment.fit}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-panel p-6 lg:p-8">
              <h3 className="text-lg font-semibold text-cream">{scenario.equipment.name}</h3>
              <ul className="mt-6 space-y-3">
                {scenario.equipment.specs.map((spec) => (
                  <li key={spec} className="flex gap-3 text-sm text-cream/80">
                    <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="min-w-0 break-words">{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {scenario.images.slice(1).map((src) => (
              <div key={src} className="aspect-[16/10] overflow-hidden rounded-xl">
                <img
                  src={src}
                  alt={`Application photo for ${scenario.title}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capability demos */}
      {(() => {
        const scenarioVideos = videos.filter((v) => v.scenarioIds.includes(scenario.id))
        if (scenarioVideos.length === 0) return null
        return (
          <section className="border-t border-border bg-surface">
            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
              <SectionHeader
                label="Video"
                title="Capability demonstrations"
                description="Manufacturer demonstration videos. These are not Charlie Studio Kenya deployments or case studies."
              />
              <div className="mt-10 max-w-3xl space-y-10">
                {scenarioVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </div>
          </section>
        )
      })()}

      {/* Applicability */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="rounded-2xl border border-border bg-panel p-8 lg:p-12">
          <SectionHeader title="Applicability" />
          <p className="mt-6 max-w-3xl leading-relaxed text-cream/80">
            {scenario.applicability}
          </p>
        </div>
      </section>

      {/* Prev / Next */}
      <nav className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <div className="flex justify-between border-t border-border pt-8">
          {prevId ? (
            <Link
              to={`/solutions/${prevId}`}
              className="group flex flex-col text-left"
            >
              <span className="text-xs uppercase tracking-wider text-muted">Previous</span>
              <span className="mt-1 inline-flex items-center gap-2 font-semibold text-cream group-hover:text-accent">
                <ArrowLeft size={16} aria-hidden="true" /> {scenarios[prevId].title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {nextId && (
            <Link
              to={`/solutions/${nextId}`}
              className="group flex flex-col text-right"
            >
              <span className="text-xs uppercase tracking-wider text-muted">Next</span>
              <span className="mt-1 inline-flex items-center gap-2 font-semibold text-cream group-hover:text-accent">
                {scenarios[nextId].title} <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  )
}
