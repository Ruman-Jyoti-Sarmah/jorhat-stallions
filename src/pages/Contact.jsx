import { useState } from 'react'
import { useSelector } from 'react-redux'
import SectionHeading from '../components/common/SectionHeading'

export default function Contact() {
  const team = useSelector((state) => state.team)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="section-pad">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Get in Touch"
            title="Contact the Franchise"
            description="Media accreditation, partnership enquiries and fan mail — reach the Jorhat Stallions office directly."
          />

          <dl className="space-y-5 text-sm">
            <div>
              <dt className="eyebrow mb-1">Franchise Office</dt>
              <dd className="text-cream/70">{team.homeGround}, Jorhat, Assam, India</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Email</dt>
              <dd className="text-cream/70">office@jorhatstallions.com</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Phone</dt>
              <dd className="text-cream/70">+91 376 000 1234</dd>
            </div>
          </dl>
        </div>

        <div className="card-panel p-8">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <span className="font-display text-3xl text-stallion-400">Message Sent</span>
              <p className="text-cream/60">
                Thanks for reaching out — the franchise office will get back to you shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false)
                  setForm({ name: '', email: '', message: '' })
                }}
                className="btn-outline mt-4"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label htmlFor="name" className="eyebrow mb-2 block">Name</label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-sm border border-white/10 bg-pitch-800 px-4 py-3 text-cream outline-none focus:border-stallion-500"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="eyebrow mb-2 block">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-sm border border-white/10 bg-pitch-800 px-4 py-3 text-cream outline-none focus:border-stallion-500"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="eyebrow mb-2 block">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-sm border border-white/10 bg-pitch-800 px-4 py-3 text-cream outline-none focus:border-stallion-500"
                  placeholder="How can we help?"
                />
              </div>
              <button type="submit" className="btn-primary justify-center">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
