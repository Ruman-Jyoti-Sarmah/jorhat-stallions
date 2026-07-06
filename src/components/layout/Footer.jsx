import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Footer() {
  const team = useSelector((state) => state.team)

  return (
    <footer className="border-t border-white/5 bg-pitch-900/60">
      <div className="grid gap-10 px-6 py-16 sm:px-10 lg:grid-cols-4 lg:px-20">
        <div>
          <span className="block font-display text-2xl tracking-wide text-cream">
            Jorhat Stallions
          </span>
          <p className="mt-3 max-w-xs text-sm text-cream/60">{team.tagline}</p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-widest2 text-cream/40">
            {team.association}
          </p>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li><NavLink to="/squad" className="hover:text-stallion-400">Squad</NavLink></li>
            <li><NavLink to="/schedule" className="hover:text-stallion-400">Schedule</NavLink></li>
            <li><NavLink to="/news" className="hover:text-stallion-400">News</NavLink></li>
            <li><NavLink to="/gallery" className="hover:text-stallion-400">Gallery</NavLink></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Franchise</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>{team.homeGround}</li>
            <li>Founded {team.founded}</li>
            <li>Head Coach — {team.headCoach}</li>
            <li>Captain — {team.captain}</li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Follow the herd</h4>
          <div className="flex gap-3">
            {['Instagram', 'X', 'YouTube'].map((s) => (
              <a
                key={s}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-xs font-mono text-cream/70 transition-colors hover:border-stallion-500 hover:text-stallion-400"
              >
                {s[0]}
              </a>
            ))}
          </div>
          <p className="mt-6 text-xs text-cream/40">
            For accreditation and media queries, reach the franchise office directly.
          </p>
        </div>
      </div>

      <div className="stitch-line h-1 w-full" />

      <div className="flex flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-cream/40 sm:flex-row sm:px-10 lg:px-20">
        <p>&copy; {new Date().getFullYear()} Jorhat Stallions Cricket Franchise. All rights reserved.</p>
        <p className="font-mono uppercase tracking-widest2">Assam Premier League · Season 1</p>
      </div>
    </footer>
  )
}
