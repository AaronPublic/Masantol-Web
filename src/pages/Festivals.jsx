import { CalendarCheck, Leaf, Boat, Bird, Sparkle } from '@phosphor-icons/react'
import PageHero from '../components/PageHero.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { festivals, attractions } from '../data/siteContent.js'
import heroImage from '../assets/images/festival-fish-costume.jpg'
import dancers from '../assets/images/festival-dancers.jpg'
import fisherfolk from '../assets/images/festival-fisherfolk.jpg'
import fishCostume from '../assets/images/festival-fish-costume.jpg'
import './Festivals.css'

const gallery = [
  { src: dancers, alt: 'Young dancers in orange costumes and yellow headscarves carrying trays of fish and crabs' },
  { src: fisherfolk, alt: 'Street dance performers acting out a fisherman casting his net in front of a painted river backdrop' },
  { src: fishCostume, alt: 'Performer in a blue and gold costume with giant fish props dancing at the festival' },
]

const festivalIcons = [Sparkle, Leaf]
const attractionIcons = [Boat, Bird]

export default function Festivals() {
  return (
    <div className="festivals">
      <PageHero
        eyebrow="Festivals & tourism"
        title="Celebrate with Masantol"
        subtitle="Colorful festivals, riverside culture and nature — all in Pampanga’s southernmost town."
        image={heroImage}
      />

      {/* Festivals */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Festivals" title="Our celebrations" />
          <div className="fest-list">
            {festivals.map((festival, index) => {
              const Icon = festivalIcons[index]
              return (
                <article key={festival.id} id={festival.id} className="fest-card">
                  <span className="fest-card__icon">
                    <Icon size={32} weight="duotone" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="fest-card__when">
                      <CalendarCheck size={18} aria-hidden="true" /> {festival.when}
                    </p>
                    <h3>{festival.name}</h3>
                    <p>{festival.text}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section section--tinted">
        <div className="container">
          <SectionTitle
            eyebrow="Gallery"
            title="Masantol Seafood Festival"
            intro="Street dancers bring the town’s fishing heritage to life every May 1."
          />
          <ul className="fest-gallery">
            {gallery.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <img src={photo.src} alt={photo.alt} loading="lazy" width="1200" height="800" />
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Attractions */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Things to do"
            title="Nature & river experiences"
            intro="Discover the waters and wildlife where the Pampanga River meets Manila Bay."
          />
          <ul className="fest-attractions">
            {attractions.map((place, index) => {
              const Icon = attractionIcons[index]
              return (
                <li key={place.name} className="fest-attraction">
                  <Icon size={40} weight="duotone" aria-hidden="true" className="fest-attraction__icon" />
                  <span className="fest-attraction__status">{place.status}</span>
                  <h3>{place.name}</h3>
                  <p>{place.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </div>
  )
}
