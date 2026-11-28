import { Link } from 'react-router-dom'
import { ArrowRight, Fish, Confetti, Bank, Lightbulb } from '@phosphor-icons/react'
import SectionTitle from '../components/SectionTitle.jsx'
import { quickFacts, mayor, taglines, town } from '../data/siteContent.js'
import heroImage from '../assets/images/festival-fish-costume.jpg'
import dancersImage from '../assets/images/festival-dancers.jpg'
import fisherfolkImage from '../assets/images/festival-fisherfolk.jpg'
import logo from '../assets/images/logo-turismo.jpg'
import './Home.css'

const highlights = [
  {
    to: '/seafood',
    icon: Fish,
    title: 'Seafood Capital',
    text: 'Home of the highest seafood supply in Central Luzon — sugpo, alimango and tabang talangka.',
    image: fisherfolkImage,
    alt: 'Dancers in a fishing-themed performance with a fisherman casting a net',
  },
  {
    to: '/festivals',
    icon: Confetti,
    title: 'Festivals & Tourism',
    text: 'Celebrate the Masantol Seafood Festival every May 1 and the Palapat Festival.',
    image: dancersImage,
    alt: 'Smiling festival dancers in orange and green costumes carrying seafood trays',
  },
  {
    to: '/government',
    icon: Bank,
    title: 'Local Government',
    text: 'Learn about Mayor Danilo S. Guintu’s programs for a safer, healthier Masantol.',
    image: logo,
    alt: 'Masantol Turismo logo',
    contain: true,
  },
]

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="home-hero">
        <img
          src={heroImage}
          alt=""
          className="home-hero__image"
          width="2048"
          height="1366"
          fetchPriority="high"
        />
        <div className="home-hero__overlay" />
        <div className="container home-hero__content">
          <p className="home-hero__eyebrow">{town.officialName}</p>
          <h1>
            Masantol: <span>Seafood Capital</span> ng Pampanga!
          </h1>
          <p className="home-hero__lead">
            The southernmost town of Pampanga, where the Pampanga River meets
            Manila Bay — rich in seafood, culture and Kapampangan pride.
          </p>
          <div className="home-hero__actions">
            <Link to="/festivals" className="btn btn--primary">
              Explore Festivals <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link to="/seafood" className="btn btn--outline">
              Discover Our Seafood
            </Link>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="home-facts" aria-label="Quick facts about Masantol">
        <div className="container">
          <dl className="home-facts__grid">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="home-facts__item">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Highlights */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Discover Masantol"
            title="Balen ning Masantol"
            intro={`Named after the santol fruit and guided by the motto “${town.motto},” Masantol is a proud riverside town of fisherfolk, festivals and progress.`}
          />
          <div className="home-cards">
            {highlights.map(({ to, icon: Icon, title, text, image, alt, contain }) => (
              <Link key={to} to={to} className="home-card">
                <div className={contain ? 'home-card__media home-card__media--contain' : 'home-card__media'}>
                  <img src={image} alt={alt} loading="lazy" width="600" height="400" />
                </div>
                <div className="home-card__body">
                  <span className="home-card__icon">
                    <Icon size={24} weight="bold" aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="home-card__more">
                    Learn more <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mayor teaser */}
      <section className="section section--tinted">
        <div className="container home-mayor">
          <Lightbulb size={56} weight="duotone" className="home-mayor__icon" aria-hidden="true" />
          <h2 className="home-mayor__vision">
            A dream for Masantol to become one of the most developed
            municipalities in Pampanga.
          </h2>
          <p className="home-mayor__name">
            The vision of Mayor {mayor.name}
            <span>{mayor.title}</span>
          </p>
          <Link to="/government" className="btn btn--green">
            See the Mayor’s programs <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Tagline band */}
      <section className="home-tagline">
        <div className="container">
          <p className="home-tagline__text">{taglines[1]}</p>
          <Link to="/contact" className="btn btn--green">
            Plan your visit
          </Link>
        </div>
      </section>
    </div>
  )
}
