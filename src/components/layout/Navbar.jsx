import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/squad', label: 'Squad' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/news', label: 'News' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const team = useSelector((state) => state.team)

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-pitch-950/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 py-4 sm:px-10 lg:px-20">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-stallion-500/60 bg-pitch-900">
            <svg viewBox="0 0 48 48" className="h-6 w-6" fill="none">
              <path
                d="M6 34c4-10 10-16 16-19 3.5-1.7 8-2.5 11-1 1.4.7 1 2.6-.3 3.2-3 1.4-5 2.6-6.4 4.4 2.6.2 5 1.3 6.7 3.4.9 1.1-.2 2.6-1.6 2.3-2.7-.6-5.2-.4-7.3.9C21.6 29.6 19 33.4 17 38"
                stroke="#3FC97C"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl tracking-wide text-cream">
              Jorhat Stallions
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest2 text-stallion-400">
              {team.league} · {team.season}
            </span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `font-mono text-xs uppercase tracking-widest2 transition-colors ${
                  isActive ? 'text-stallion-400' : 'text-cream/70 hover:text-cream'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/schedule" className="btn-primary">
            Next Match
          </NavLink>
        </nav>

        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span
            className={`h-0.5 w-6 bg-cream transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`}
          />
          <span className={`h-0.5 w-6 bg-cream transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span
            className={`h-0.5 w-6 bg-cream transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/5 bg-pitch-950 px-6 py-4 lg:hidden">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-sm px-3 py-3 font-mono text-sm uppercase tracking-widest2 ${
                  isActive ? 'bg-stallion-500/10 text-stallion-400' : 'text-cream/70'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
