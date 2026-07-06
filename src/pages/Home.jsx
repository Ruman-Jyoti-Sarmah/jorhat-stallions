import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Hero from '../components/home/Hero'
import Stats from '../components/home/Stats'
import Sponsors from '../components/home/Sponsors'
import SectionHeading from '../components/common/SectionHeading'
import PlayerCard from '../components/common/PlayerCard'
import MatchCard from '../components/common/MatchCard'

export default function Home() {
  const players = useSelector((state) => state.players.list)
  const matches = useSelector((state) => state.matches.list)
  const news = useSelector((state) => state.news.list)

  const featuredPlayers = players.filter((p) => p.isCaptain || p.isViceCaptain).concat(
    players.filter((p) => !p.isCaptain && !p.isViceCaptain).slice(0, 2)
  )
  const upcoming = matches.filter((m) => m.status === 'upcoming').slice(0, 3)
  const latestNews = news.slice(0, 3)

  return (
    <div>
      <Hero />
      <Stats />

      <section className="section-pad">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="The Herd"
              title="Key Faces of Season 1"
              description="A blend of seasoned Assam domestic performers and uncapped talent, led from the front by Rajib Gogoi."
            />
            <Link to="/squad" className="btn-outline mb-12">Full Squad</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPlayers.map((p) => (
              <PlayerCard key={p.id} player={p} />
            ))}
          </div>
        </div>
      </section>

      <Sponsors />

      <section className="section-pad">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Fixtures"
              title="Road to the Final"
              description="Five matches into the group stage, with the season opener at home to Guwahati Titans."
            />
            <Link to="/schedule" className="btn-outline mb-12">Full Schedule</Link>
          </div>
          <div className="flex flex-col gap-4">
            {upcoming.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-white/5 bg-pitch-900/30">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Newsroom" title="Latest from the Franchise" />
            <Link to="/news" className="btn-outline mb-12">All News</Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {latestNews.map((n) => (
              <Link
                key={n.id}
                to="/news"
                className="card-panel flex flex-col gap-3 p-6 transition-colors hover:border-stallion-500/30"
              >
                <span className="w-fit rounded-full bg-stallion-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest2 text-stallion-400">
                  {n.tag}
                </span>
                <h3 className="font-display text-xl tracking-wide text-cream">{n.title}</h3>
                <p className="text-sm text-cream/60">{n.excerpt}</p>
                <span className="mt-auto font-mono text-[11px] uppercase tracking-widest2 text-cream/30">
                  {new Date(n.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
