import './PageHero.css'

// Banner shown at the top of inner pages.
// `image` is optional; without it the banner uses a plain green background.
export default function PageHero({ eyebrow, title, subtitle, image, imageAlt = '' }) {
  return (
    <section className="page-hero">
      {image && (
        <img
          src={image}
          alt={imageAlt}
          className="page-hero__image"
          width="1600"
          height="900"
          fetchPriority="high"
        />
      )}
      <div className="page-hero__overlay" />
      <div className="container page-hero__content">
        {eyebrow && <p className="page-hero__eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
      </div>
      <svg className="page-hero__wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 30 C 240 60 480 0 720 30 S 1200 60 1440 30 V60 H0 Z" />
      </svg>
    </section>
  )
}
