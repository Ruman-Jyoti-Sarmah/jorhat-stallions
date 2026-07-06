import { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import SectionHeading from '../components/common/SectionHeading'
import PlayerCard from '../components/common/PlayerCard'

const roles = ['All', 'Batsman', 'Bowler', 'All-rounder', 'Wicketkeeper']

export default function Squad() {
  const players = useSelector((state) => state.players.list)
  const [activeRole, setActiveRole] = useState('All')

  const filtered = useMemo(
    () => (activeRole === 'All' ? players : players.filter((p) => p.role === activeRole)),
    [players, activeRole]
  )

  return (
    <div className="section-pad">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Season 1"
          title="The Full Squad"
          description="Eighteen players, drawn from across Upper Assam, built for the demands of T20 cricket."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {roles.map((role) => (
            <button
              key={role}
              onClick={() => setActiveRole(role)}
              className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-widest2 transition-colors ${
                activeRole === role
                  ? 'border-stallion-500 bg-stallion-500/10 text-stallion-400'
                  : 'border-white/10 text-cream/50 hover:border-white/30'
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PlayerCard key={p.id} player={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-cream/40">No players found for this role.</p>
        )}
      </div>
    </div>
  )
}
