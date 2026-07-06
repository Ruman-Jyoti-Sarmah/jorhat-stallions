import { useSelector } from 'react-redux'
import SectionHeading from '../components/common/SectionHeading'

export default function About() {
  const team = useSelector((state) => state.team)

  return (
    <div>
      <section className="section-pad border-b border-white/5 bg-tea-texture">
        <div className="mx-auto max-w-4xl text-center">
          <span className="eyebrow">Our Story</span>
          <h1 className="heading-display mt-4 text-5xl text-cream sm:text-6xl">
            About the Franchise
          </h1>
          <p className="mt-6 text-cream/60">
            {team.association}, competing in {team.league} {team.season}.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Franchise" title="Built on Upper Assam Cricket" />
            <div className="space-y-5 text-cream/70">
              {team.about.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="card-panel h-fit p-8">
            <h3 className="eyebrow mb-6">Franchise Details</h3>
            <dl className="space-y-4 text-sm">
              {[
                ['Home Ground', team.homeGround],
                ['Founded', team.founded],
                ['Owner', team.owner],
                ['Head Coach', team.headCoach],
                ['Mentor', team.mentor],
                ['Captain', team.captain],
                ['Vice Captain', team.viceCaptain],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-white/5 pb-3">
                  <dt className="text-cream/40">{label}</dt>
                  <dd className="text-right font-medium text-cream">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-white/5 bg-pitch-900/30">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Identity" title="Colours & Crest" align="center" />
          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-6 text-center">
            <div>
              <div className="mx-auto h-16 w-16 rounded-full bg-stallion-500" />
              <p className="mt-3 font-mono text-xs uppercase tracking-widest2 text-cream/60">
                Stallion Green
              </p>
            </div>
            <div>
              <div className="mx-auto h-16 w-16 rounded-full bg-gamosa-500" />
              <p className="mt-3 font-mono text-xs uppercase tracking-widest2 text-cream/60">
                Gamosa Red
              </p>
            </div>
            <div>
              <div className="mx-auto h-16 w-16 rounded-full bg-gold-400" />
              <p className="mt-3 font-mono text-xs uppercase tracking-widest2 text-cream/60">
                Trophy Gold
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
