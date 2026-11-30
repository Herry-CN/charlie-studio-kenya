import type { VideoDemo } from '../content/siteContent'

export function VideoCard({ video }: { video: VideoDemo }) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="flex items-center justify-center overflow-hidden rounded-xl bg-black">
        <video
          key={video.id}
          controls
          playsInline
          preload="metadata"
          poster={video.poster}
          className="max-h-[640px] w-auto max-w-full object-contain md:max-h-[75vh]"
          aria-label={video.title}
        >
          <source src={video.src} type="video/mp4" />
          <p className="p-4 text-sm text-cream/70">
            Your browser does not support the video tag.
          </p>
        </video>
      </div>
      <figcaption className="text-sm leading-relaxed text-muted">
        {video.caption}
      </figcaption>
    </figure>
  )
}
