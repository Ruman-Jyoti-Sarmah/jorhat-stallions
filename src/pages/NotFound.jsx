import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="section-pad flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="font-display text-8xl text-stallion-500/30">404</span>
      <h1 className="heading-display mt-4 text-3xl text-cream">Bowled Out</h1>
      <p className="mt-3 max-w-sm text-cream/60">
        This page doesn't exist. Head back to the pavilion and try another route.
      </p>
      <Link to="/" className="btn-primary mt-8">Back to Home</Link>
    </div>
  )
}
