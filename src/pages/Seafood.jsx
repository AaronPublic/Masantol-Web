import { Link } from 'react-router-dom'
import { Shrimp, Package, Storefront, ArrowRight, Fish } from '@phosphor-icons/react'
import PageHero from '../components/PageHero.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { seafood } from '../data/siteContent.js'
import heroImage from '../assets/images/festival-dancers.jpg'
import fishCostume from '../assets/images/festival-fish-costume.jpg'
import './Seafood.css'

const productIcons = [Shrimp, Fish, Package]

export default function Seafood() {
  return (
    <div className="seafood">
      <PageHero
        eyebrow="Seafood capital"
        title="Seafood Capital of Pampanga"
        subtitle="Taste the bounty of the river and the bay."
        image={heroImage}
      />

      {/* Intro with big stat */}
      <section className="section">
        <div className="container seafood-intro">
          <div>
            <SectionTitle eyebrow="From river to table" title="The richest catch in Central Luzon" />
            <p className="seafood-intro__lead">{seafood.intro}</p>
            <p>
              Masantol’s fisherfolk work the waters where the Pampanga River
              meets Manila Bay. Their catch supplies markets across the region
              and beyond.
            </p>
          </div>
          <div className="seafood-stat">
            <span className="seafood-stat__label">Highest seafood supply in</span>
            <span className="seafood-stat__value">Central Luzon</span>
            <span className="seafood-stat__note">not only in Pampanga</span>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section section--tinted">
        <div className="container">
          <SectionTitle
            eyebrow="Taste of Masantol"
            title="Our famous products"
            intro="Sought after by buyers from outside the town and shipped out as exports."
            center
          />
          <ul className="seafood-products">
            {seafood.products.map((product, index) => {
              const Icon = productIcons[index]
              return (
                <li key={product.name} className="seafood-product">
                  <span className="seafood-product__icon">
                    <Icon size={36} weight="duotone" aria-hidden="true" />
                  </span>
                  <h3>
                    {product.name}
                    <span>{product.english}</span>
                  </h3>
                  <p>{product.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Export callout */}
      <section className="section">
        <div className="container seafood-export">
          <img
            src={fishCostume}
            alt="Festival performer in a sparkling costume with giant fish props"
            loading="lazy"
            width="2048"
            height="1366"
          />
          <div className="seafood-export__body">
            <Storefront size={40} weight="duotone" aria-hidden="true" className="seafood-export__icon" />
            <h2>Bringing Masantol to the world</h2>
            <p>
              Sugpo and alimango from Masantol draw buyers from outside the
              town, while tabang talangka (aligue) has become one of its
              best-known export products.
            </p>
            <Link to="/festivals" className="btn btn--green">
              Join the Seafood Festival <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
