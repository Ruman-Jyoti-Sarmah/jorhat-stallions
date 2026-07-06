import { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import SectionHeading from '../components/common/SectionHeading'
import MatchCard from '../components/common/MatchCard'

const tabs = ['Upcoming', 'Results']

export default function Schedule() {
  const matches = useSelector((state) => state.matches.list)
  const [tab, setTab] = useState('Upcoming')

  const filtered = useMemo(
    () =>
      matches
        .filter((m) => (tab === 'Upcoming' ? m.status === 'upcoming' : m.status === 'result'))
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    [matches, tab]
  )

  return (
    <div className="section-pad">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Season 1"
          title="Fixtures & Results"
          description="Every Jorhat Stallions match across the group stage, home and away."
        />

        <div className="mb-10 flex gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full border px-5 py-2 font-mono text-xs uppercase tracking-widest2 transition-colors ${
                tab === t
                  ? 'border-stallion-500 bg-stallion-500/10 text-stallion-400'
                  : 'border-white/10 text-cream/50 hover:border-white/30'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {filtered.map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-cream/40">No {tab.toLowerCase()} matches yet.</p>
        )}
      </div>
    </div>
  )
}
