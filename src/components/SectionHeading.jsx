export default function SectionHeading({ eyebrow, title, copy, align = 'left', light = false }) {
  return (
    <div className={`section-heading ${align === 'center' ? 'section-heading--center' : ''} ${light ? 'section-heading--light' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  )
}
