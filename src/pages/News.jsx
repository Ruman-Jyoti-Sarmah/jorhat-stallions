import { useSelector } from 'react-redux'
import SectionHeading from '../components/common/SectionHeading'

export default function News() {
  const news = useSelector((state) => state.news.list)

  return (
    <div className="section-pad">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Newsroom"
          title="Franchise News"
          description="Squad updates, fixtures and announcements from the Jorhat Stallions front office."
        />

        <div className="flex flex-col divide-y divide-white/5">
          {news.map((n) => (
            <article key={n.id} className="grid gap-4 py-8 sm:grid-cols-[140px_1fr]">
              <div>
                <span className="w-fit rounded-full bg-stallion-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest2 text-stallion-400">
                  {n.tag}
                </span>
                <p className="mt-2 font-mono text-xs text-cream/40">
                  {new Date(n.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl tracking-wide text-cream">{n.title}</h3>
                <p className="mt-2 text-cream/60">{n.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
