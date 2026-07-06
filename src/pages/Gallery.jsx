import { useState } from 'react'
import SectionHeading from '../components/common/SectionHeading'

const images = [
  { id: 1, src: 'https://picsum.photos/seed/stallions-01/800/600', caption: 'Nets session at JDSA Stadium' },
  { id: 2, src: 'https://picsum.photos/seed/stallions-02/800/600', caption: 'Squad huddle before the warm-up game' },
  { id: 3, src: 'https://picsum.photos/seed/stallions-03/800/600', caption: 'Jersey launch, June 2026' },
  { id: 4, src: 'https://picsum.photos/seed/stallions-04/800/600', caption: 'Floodlights over the home ground' },
  { id: 5, src: 'https://picsum.photos/seed/stallions-05/800/600', caption: 'Fans at the season ticket launch' },
  { id: 6, src: 'https://picsum.photos/seed/stallions-06/800/600', caption: 'Captain Rajib Gogoi at training' },
  { id: 7, src: 'https://picsum.photos/seed/stallions-07/800/600', caption: 'Pavilion under construction, May 2026' },
  { id: 8, src: 'https://picsum.photos/seed/stallions-08/800/600', caption: 'Warm-up win over Assam Under-23s' },
  { id: 9, src: 'https://picsum.photos/seed/stallions-09/800/600', caption: 'Tea garden backdrop beyond the boundary' },
]

export default function Gallery() {
  const [active, setActive] = useState(null)

  return (
    <div className="section-pad">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="In Pictures"
          title="Gallery"
          description="Moments from the build-up to Season 1, on and off the field."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {images.map((img) => (
            <button
              key={img.id}
              onClick={() => setActive(img)}
              className="group relative aspect-[4/3] overflow-hidden rounded-md border border-white/5"
            >
              <img
                src={img.src}
                alt={img.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-pitch-950/90 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-left text-xs text-cream">{img.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-pitch-950/95 p-6"
          onClick={() => setActive(null)}
        >
          <div className="max-w-3xl">
            <img src={active.src} alt={active.caption} className="max-h-[70vh] w-full rounded-md object-cover" />
            <p className="mt-4 text-center font-mono text-sm uppercase tracking-widest2 text-cream/60">
              {active.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
