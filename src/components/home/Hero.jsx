import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

function useCountdown(targetDate) {
  const target = new Date(targetDate).getTime()
  const now = Date.now()
  const diff = Math.max(target - now, 0)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const mins = Math.floor((diff / (1000 * 60)) % 60)
  return { days, hours, mins }
}

export default function Hero() {
  const team = useSelector((state) => state.team)
  const nextMatch = useSelector((state) =>
    state.matches.list.find((m) => m.status === 'upcoming')
  )
  const countdown = useCountdown(`${nextMatch.date}T${nextMatch.time}:00`)

  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-tea-texture bg-pitch-950">
      <div className="absolute inset-0 bg-field-lines opacity-40" aria-hidden="true" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-stallion-600/20 blur-3xl" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 sm:px-10 lg:flex-row lg:items-center lg:px-20 lg:py-32">
        <div className="flex-1">
          <span className="eyebrow">{team.association}</span>
          <h1 className="heading-display mt-4 text-6xl leading-[0.95] text-cream sm:text-7xl lg:text-8xl">
            Jorhat
            <br />
            <span className="text-stallion-400">Stallions</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-cream/70">
            {team.tagline}. Representing Upper Assam in {team.league} {team.season}.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/squad" className="btn-primary">
              Meet the Squad
            </Link>
            <Link to="/schedule" className="btn-outline">
              Full Schedule
            </Link>
          </div>
        </div>

        <div className="w-full max-w-md flex-shrink-0 lg:w-96">
          <div className="card-panel border-stallion-500/20 p-6 shadow-card">
            <p className="eyebrow mb-4">Next Fixture</p>
            <p className="font-display text-3xl tracking-wide text-cream">
              vs {nextMatch.opponent}
            </p>
            <p className="mt-1 text-sm text-cream/50">
              {nextMatch.venue} · {nextMatch.isHome ? 'Home' : 'Away'}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/5 pt-6">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hrs', value: countdown.hours },
                { label: 'Mins', value: countdown.mins },
              ].map((item) => (
                <div key={item.label} className="rounded-sm bg-pitch-800 py-4 text-center">
                  <p className="font-mono text-3xl font-bold text-stallion-400">
                    {String(item.value).padStart(2, '0')}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-cream/40">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
