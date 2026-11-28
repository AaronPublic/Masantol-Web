import { ShieldCheck, Student, FirstAidKit, Bridge, Medal, UserCircle } from '@phosphor-icons/react'
import PageHero from '../components/PageHero.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { mayor, taglines } from '../data/siteContent.js'
import heroImage from '../assets/images/festival-dancers.jpg'
import './Government.css'

// One icon per achievement, in the same order as mayor.achievements
const achievementIcons = [ShieldCheck, Student, FirstAidKit, Bridge]

export default function Government() {
  return (
    <div className="government">
      <PageHero
        eyebrow="Local government"
        title="Mayor & Government"
        subtitle="Leadership working for a safer, healthier and more developed Masantol."
        image={heroImage}
      />

      {/* Mayor profile */}
      <section className="section">
        <div className="container gov-profile">
          <div className="gov-profile__card">
            <div className="gov-profile__photo" role="img" aria-label="Photo of the Mayor coming soon">
              <UserCircle size={120} weight="thin" aria-hidden="true" />
            </div>
            <h2 className="gov-profile__name">{mayor.name}</h2>
            <p className="gov-profile__title">{mayor.title}</p>
          </div>

          <div>
            <SectionTitle eyebrow="Our mayor" title="A vision for Masantol" />
            <p className="gov-profile__vision">{mayor.vision}</p>
            <p>
              Under Mayor Guintu’s leadership, the municipality has focused on
              peace and order, education, infrastructure and — most recently —
              healthcare, so that every Masantoleño can share in the town’s progress.
            </p>
            <p className="gov-profile__tagline">{taglines[2]}</p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section section--tinted">
        <div className="container">
          <SectionTitle
            eyebrow="Programs & achievements"
            title="Building a better Masantol"
            center
          />
          <ul className="gov-grid">
            {mayor.achievements.map((item, index) => {
              const Icon = achievementIcons[index]
              return (
                <li key={item.title} className="gov-card">
                  <span className="gov-card__icon">
                    <Icon size={28} weight="bold" aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Awards */}
      <section className="section">
        <div className="container">
          <div className="gov-awards">
            <Medal size={64} weight="duotone" className="gov-awards__icon" aria-hidden="true" />
            <div>
              <h2>{mayor.awards.title}</h2>
              <p>{mayor.awards.text}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
