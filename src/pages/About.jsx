import { CalendarBlank, MapPin, Tree, Users } from '@phosphor-icons/react'
import PageHero from '../components/PageHero.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { town } from '../data/siteContent.js'
import heroImage from '../assets/images/festival-fisherfolk.jpg'
import logo from '../assets/images/logo-turismo.jpg'
import './About.css'

const history = [
  { year: '1878', text: 'Masantol is founded as its own town, separating from Macabebe.' },
  { year: '1907', text: 'Masantol is reinstated as a municipality.' },
  { year: '2014', text: 'The first Masantol Seafood Festival is held on May 1.' },
  { year: '2020', text: 'The national census counts 57,990 residents.' },
]

const facts = [
  { label: 'Official name', value: town.officialName },
  { label: 'Province', value: town.province },
  { label: 'Classification', value: town.classification },
  { label: 'Founded', value: town.founded },
  { label: 'Reinstated', value: town.reinstated },
  { label: 'Barangays', value: town.barangays },
  { label: 'Land area', value: `${town.areaKm2} km²` },
  { label: `Population (${town.populationYear})`, value: town.population.toLocaleString('en-PH') },
  { label: 'Motto', value: town.motto },
]

export default function About() {
  return (
    <div className="about">
      <PageHero
        eyebrow="About the town"
        title="Balen ning Masantol"
        subtitle="The southernmost town of Pampanga, where river, bay and community meet."
        image={heroImage}
      />

      {/* Intro */}
      <section className="section">
        <div className="container about-intro">
          <div>
            <SectionTitle eyebrow="Who we are" title="A proud riverside town" />
            <p>
              Masantol is a {town.classification} in the province of Pampanga.
              Its official Kapampangan name is <strong>“{town.officialName}.”</strong>{' '}
              It is the southernmost town in the province and is almost
              surrounded by Macabebe, which it was once part of.
            </p>
            <p>
              The town’s name comes from the <strong>santol</strong> fruit, and
              its motto is <strong>“{town.motto}.”</strong> Today, Masantol is
              home to {town.population.toLocaleString('en-PH')} residents living
              in {town.barangays} barangays across {town.areaKm2} km².
            </p>

            <ul className="about-badges">
              <li><MapPin size={22} aria-hidden="true" /> Southernmost town of Pampanga</li>
              <li><Tree size={22} aria-hidden="true" /> Named after the santol fruit</li>
              <li><Users size={22} aria-hidden="true" /> 26 barangays</li>
            </ul>
          </div>

          <figure className="about-logo">
            <img src={logo} alt="Masantol Turismo logo showing the church, Saint Michael, a crab, santol fruits, bamboo and festival dancers" width="1250" height="1250" loading="lazy" />
            <figcaption>Masantol Turismo</figcaption>
          </figure>
        </div>
      </section>

      {/* History timeline */}
      <section className="section section--tinted">
        <div className="container">
          <SectionTitle eyebrow="Our story" title="Milestones in history" center />
          <ol className="about-timeline">
            {history.map((item) => (
              <li key={item.year} className="about-timeline__item">
                <span className="about-timeline__year">
                  <CalendarBlank size={18} aria-hidden="true" /> {item.year}
                </span>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Facts table */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="At a glance" title="Masantol in numbers" />
          <div className="about-table-wrap">
            <table className="about-table">
              <caption className="visually-hidden">Key facts about Masantol</caption>
              <tbody>
                {facts.map((fact) => (
                  <tr key={fact.label}>
                    <th scope="row">{fact.label}</th>
                    <td>{fact.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}
