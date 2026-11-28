import { SectionHeader } from '../components/SectionHeader'
import { ScenarioCard } from '../components/ScenarioCard'
import { CTASection } from '../components/CTASection'
import { homepageScenarioOrder, scenarios } from '../content/siteContent'

export function SolutionsList() {
  const ordered = homepageScenarioOrder.map((id) => scenarios[id])

  return (
    <>
      <section className="relative overflow-hidden bg-surface py-20 lg:py-28">
        <div className="absolute inset-0 gradient-radial" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            label="Solutions"
            title="Solutions by scenario"
            description="Each page covers the background, customer pain, what the equipment does, the value it creates, and where it applies."
            align="center"
          />
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ordered.map((scenario) => (
              <ScenarioCard key={scenario.id} scenario={scenario} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
