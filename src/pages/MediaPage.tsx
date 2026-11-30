import { SectionHeader } from '../components/SectionHeader'
import { MediaGrid } from '../components/MediaGrid'
import { VideoCard } from '../components/VideoCard'
import { CTASection } from '../components/CTASection'
import { videos } from '../content/siteContent'

export function MediaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-surface py-20 lg:py-28">
        <div className="absolute inset-0 gradient-radial" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            label="Application media"
            title="Photos & capability demos"
            description="Still images extracted from the product briefing, plus manufacturer demonstration videos."
            align="center"
          />
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            label="Videos"
            title="Capability demonstrations"
            description="Manufacturer demonstration videos of the wheeled-legged platform in action. These are not Charlie Studio Kenya deployments or case studies."
          />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      <MediaGrid />
      <CTASection />
    </>
  )
}
