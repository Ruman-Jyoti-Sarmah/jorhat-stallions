const dateFmt = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

export default function MatchCard({ match }) {
  const isResult = match.status === 'result'

  return (
    <div className="card-panel flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 flex-shrink-0 flex-col items-center justify-center rounded-sm bg-pitch-800 font-mono">
          <span className="text-[10px] uppercase tracking-widest2 text-stallion-400">
            {new Date(match.date).toLocaleDateString('en-IN', { month: 'short' })}
          </span>
          <span className="text-lg font-bold text-cream">
            {new Date(match.date).toLocaleDateString('en-IN', { day: '2-digit' })}
          </span>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest2 text-cream/40">
            {match.type || `Match ${match.matchNo}`} · {match.isHome ? 'Home' : 'Away'}
          </p>
          <h3 className="font-display text-2xl tracking-wide text-cream">
            Stallions <span className="text-cream/40">vs</span> {match.opponent}
          </h3>
          <p className="text-sm text-cream/60">{match.venue}</p>
        </div>
      </div>

      <div className="flex flex-col items-start gap-1 sm:items-end">
        {isResult ? (
          <>
            <span
              className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest2 ${
                match.result === 'won'
                  ? 'bg-stallion-500/15 text-stallion-400'
                  : 'bg-gamosa-500/15 text-gamosa-500'
              }`}
            >
              {match.summary}
            </span>
            <p className="font-mono text-xs text-cream/50">
              {match.scoreFor} · {match.scoreAgainst}
            </p>
          </>
        ) : (
          <>
            <span className="rounded-full bg-gold-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest2 text-gold-400">
              Upcoming
            </span>
            <p className="font-mono text-xs text-cream/50">
              {dateFmt(match.date)} · {match.time} IST
            </p>
          </>
        )}
      </div>
    </div>
  )
}
