import { Link } from 'react-router-dom'
import { HeroSection } from '../components/HeroSection'
import { SectionHeader } from '../components/SectionHeader'
import { ScenarioCard } from '../components/ScenarioCard'
import { StatGrid } from '../components/StatGrid'
import { CTASection } from '../components/CTASection'
import { capabilities, homepageScenarioOrder, qualitySupport, scenarios } from '../content/siteContent'

export function Home() {
  const orderedScenarios = homepageScenarioOrder.map((id) => scenarios[id])

  return (
    <>
      <HeroSection />

      {/* Scenarios */}
      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              label="Solutions"
              title="Scenarios we solve"
              description="Every solution starts with the customer problem. Equipment is selected to fit the scene, not the other way around."
            />
            <Link
              to="/solutions"
              className="shrink-0 text-sm font-semibold text-accent hover:underline"
            >
              View all scenarios
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {orderedScenarios.map((scenario, index) => (
              <ScenarioCard
                key={scenario.id}
                scenario={scenario}
                featured={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      <StatGrid />

      {/* Capabilities */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-8">
          <SectionHeader
            label="Technology"
            title={capabilities.title}
            description="The platform is built around four core capabilities that close the loop from detection to deterrence."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {capabilities.items.map((cap) => (
              <div
                key={cap.number}
                className="rounded-2xl border border-border bg-panel p-6 lg:p-8"
              >
                <span className="text-4xl font-bold text-accent/30">{cap.number}</span>
                <h3 className="mt-2 text-xl font-semibold text-cream">{cap.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Support */}
      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-panel p-8 lg:p-10">
              <h3 className="text-2xl font-semibold text-cream">{qualitySupport.quality.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{qualitySupport.quality.description}</p>
            </div>
            <div className="rounded-2xl border border-border bg-panel p-8 lg:p-10">
              <h3 className="text-2xl font-semibold text-cream">{qualitySupport.support.title}</h3>
              <ul className="mt-6 space-y-3">
                {qualitySupport.support.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted">
                    <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
