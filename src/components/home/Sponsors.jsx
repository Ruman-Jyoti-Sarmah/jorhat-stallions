const sponsors = [
  'Brahmaputra Ventures',
  'Tea Capital Motors',
  'Kaziranga Foods',
  'Upper Assam Bank',
  'Gamosa Textiles',
  'Jorhat Steel Works',
]

export default function Sponsors() {
  return (
    <section className="border-b border-white/5 py-12">
      <p className="text-center font-mono text-xs uppercase tracking-widest2 text-cream/40">
        Proud Partners
      </p>
      <div className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-6">
        {sponsors.map((s) => (
          <span key={s} className="font-display text-xl tracking-wide text-cream/30">
            {s}
          </span>
        ))}
      </div>
    </section>
  )
}
