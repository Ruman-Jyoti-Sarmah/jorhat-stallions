import { Link } from 'react-router-dom'

export default function PlayerCard({ player }) {
  return (
    <Link
      to={`/squad/${player.id}`}
      className="card-panel group flex flex-col justify-between p-6 transition-transform hover:-translate-y-1 hover:border-stallion-500/40"
    >
      <div className="flex items-start justify-between">
        <span className="font-mono text-4xl font-bold text-white/10 transition-colors group-hover:text-stallion-500/30">
          {String(player.jersey).padStart(2, '0')}
        </span>
        {(player.isCaptain || player.isViceCaptain) && (
          <span className="rounded-full border border-gold-400/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest2 text-gold-400">
            {player.isCaptain ? 'Captain' : 'Vice Captain'}
          </span>
        )}
      </div>

      <div className="mt-6 h-0.5 w-10 bg-gamosa-500" />

      <h3 className="mt-4 font-display text-2xl tracking-wide text-cream">{player.name}</h3>
      <p className="font-mono text-xs uppercase tracking-widest2 text-stallion-400">{player.role}</p>

      <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/5 pt-4 text-center">
        <div>
          <p className="font-mono text-sm font-bold text-cream">{player.matches}</p>
          <p className="text-[10px] uppercase tracking-widest2 text-cream/40">Mat</p>
        </div>
        <div>
          <p className="font-mono text-sm font-bold text-cream">{player.runs}</p>
          <p className="text-[10px] uppercase tracking-widest2 text-cream/40">Runs</p>
        </div>
        <div>
          <p className="font-mono text-sm font-bold text-cream">{player.wickets}</p>
          <p className="text-[10px] uppercase tracking-widest2 text-cream/40">Wkts</p>
        </div>
      </div>
    </Link>
  )
}
