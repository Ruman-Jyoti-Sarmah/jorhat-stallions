import { useParams, Link, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function PlayerDetail() {
  const { id } = useParams()
  const player = useSelector((state) => state.players.list.find((p) => p.id === id))

  if (!player) return <Navigate to="/squad" replace />

  const stats = [
    { label: 'Matches', value: player.matches },
    { label: 'Runs', value: player.runs },
    { label: 'Wickets', value: player.wickets },
    { label: 'Age', value: player.age },
  ]

  return (
    <div className="section-pad">
      <div className="mx-auto max-w-5xl">
        <Link to="/squad" className="mb-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-cream/50 hover:text-stallion-400">
          ← Back to Squad
        </Link>

        <div className="card-panel overflow-hidden">
          <div className="bg-tea-texture p-10 sm:p-14">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-7xl font-bold text-white/10 sm:text-8xl">
                  {String(player.jersey).padStart(2, '0')}
                </span>
                <h1 className="heading-display -mt-2 text-4xl text-cream sm:text-5xl">
                  {player.name}
                </h1>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest2 text-stallion-400">
                  {player.role} · {player.hometown}
                </p>
              </div>
              {(player.isCaptain || player.isViceCaptain) && (
                <span className="rounded-full border border-gold-400/50 px-3 py-1 font-mono text-xs uppercase tracking-widest2 text-gold-400">
                  {player.isCaptain ? 'Captain' : 'Vice Captain'}
                </span>
              )}
            </div>
          </div>

          <div className="grid gap-10 p-10 sm:p-14 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="eyebrow mb-4">Player Profile</h2>
              <p className="text-cream/70">{player.bio}</p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-sm bg-pitch-800 py-5 text-center">
                    <p className="font-mono text-2xl font-bold text-stallion-400">{s.value}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-cream/40">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="eyebrow mb-4">Playing Style</h2>
              <dl className="space-y-4 text-sm">
                {[
                  ['Batting', player.battingStyle],
                  ['Bowling', player.bowlingStyle],
                  ['Hometown', player.hometown],
                  ['Jersey No.', `#${player.jersey}`],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between border-b border-white/5 pb-3">
                    <dt className="text-cream/40">{label}</dt>
                    <dd className="font-medium text-cream">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
