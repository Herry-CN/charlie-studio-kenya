import { useState } from 'react'
import { media } from '../content/siteContent'

export function MediaGrid() {
  const [filter, setFilter] = useState<string>('All')
  const categories = ['All', ...Array.from(new Set(media.map((m) => m.category)))]
  const filtered = filter === 'All' ? media : media.filter((m) => m.category === filter)

  return (
    <section className="bg-charcoal py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                filter === category
                  ? 'border-accent bg-accent text-charcoal'
                  : 'border-border text-cream/80 hover:border-accent hover:text-accent'
              }`}
              aria-pressed={filter === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <figure
              key={item.src}
              className="group overflow-hidden rounded-2xl border border-border bg-panel"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <figcaption className="p-4 text-sm leading-relaxed text-cream/80">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
