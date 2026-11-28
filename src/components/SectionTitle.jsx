import './SectionTitle.css'

// Small label + heading + optional intro text, used at the top of sections.
export default function SectionTitle({ eyebrow, title, intro, center = false }) {
  return (
    <div className={center ? 'section-title section-title--center' : 'section-title'}>
      {eyebrow && <p className="section-title__eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {intro && <p className="section-title__intro">{intro}</p>}
    </div>
  )
}
