import { SectionHeader } from '../components/SectionHeader'
import { MediaGrid } from '../components/MediaGrid'
import { CTASection } from '../components/CTASection'

export function MediaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-surface py-20 lg:py-28">
        <div className="absolute inset-0 gradient-radial" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            label="Application media"
            title="Photos from the field"
            description="Still images extracted from the product briefing. No videos are published on this site."
            align="center"
          />
        </div>
      </section>
      <MediaGrid />
      <CTASection />
    </>
  )
}
