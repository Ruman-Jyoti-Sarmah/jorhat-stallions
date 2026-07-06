export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={`mb-12 flex max-w-2xl flex-col gap-3 ${alignment}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="heading-display text-4xl text-cream sm:text-5xl">{title}</h2>
      {description && <p className="text-cream/60">{description}</p>}
    </div>
  )
}
