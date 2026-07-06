import { useSelector } from 'react-redux'

export default function Stats() {
  const honours = useSelector((state) => state.team.honours)

  return (
    <section className="border-b border-white/5 bg-pitch-900/40">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-white/5 px-6 sm:px-10 lg:grid-cols-4 lg:px-20">
        {honours.map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-1 py-10 text-center">
            <span className="font-mono text-4xl font-bold text-stallion-400 sm:text-5xl">
              {item.value}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest2 text-cream/50">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
