import { Buildings, MapPin, Clock, Phone, EnvelopeSimple, FacebookLogo } from '@phosphor-icons/react'
import PageHero from '../components/PageHero.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { contact } from '../data/siteContent.js'
import './Contact.css'

// Placeholders are written like "[Add official hotline]".
const isPlaceholder = (value) => !value || value.startsWith('[')

// Only allow real https links to be rendered as clickable links.
const isSafeUrl = (url) => {
  try {
    return new URL(url).protocol === 'https:'
  } catch {
    return false
  }
}

function InfoValue({ value }) {
  return <p className={isPlaceholder(value) ? 'placeholder-text' : ''}>{value}</p>
}

export default function Contact() {
  return (
    <div className="contact">
      <PageHero
        eyebrow="Contact"
        title="Visit Masantol"
        subtitle="Find the Municipal Hall and get in touch with the local government."
      />

      <section className="section">
        <div className="container contact-grid">
          <div>
            <SectionTitle eyebrow="Get in touch" title="Municipal Hall" />

            <ul className="contact-list">
              <li className="contact-item">
                <Buildings size={28} weight="duotone" aria-hidden="true" />
                <div>
                  <h3>Office</h3>
                  <InfoValue value={contact.office} />
                </div>
              </li>
              <li className="contact-item">
                <MapPin size={28} weight="duotone" aria-hidden="true" />
                <div>
                  <h3>Address</h3>
                  <InfoValue value={contact.address} />
                </div>
              </li>
              <li className="contact-item">
                <Clock size={28} weight="duotone" aria-hidden="true" />
                <div>
                  <h3>Office hours</h3>
                  <InfoValue value={contact.hours} />
                </div>
              </li>
              <li className="contact-item">
                <Phone size={28} weight="duotone" aria-hidden="true" />
                <div>
                  <h3>Hotline</h3>
                  <InfoValue value={contact.hotline} />
                </div>
              </li>
              <li className="contact-item">
                <EnvelopeSimple size={28} weight="duotone" aria-hidden="true" />
                <div>
                  <h3>Email</h3>
                  <InfoValue value={contact.email} />
                </div>
              </li>
              <li className="contact-item">
                <FacebookLogo size={28} weight="duotone" aria-hidden="true" />
                <div>
                  <h3>Facebook</h3>
                  {isSafeUrl(contact.facebookUrl) ? (
                    <p>
                      <a href={contact.facebookUrl} target="_blank" rel="noopener noreferrer">
                        Official Facebook page
                      </a>
                    </p>
                  ) : (
                    <p className="placeholder-text">[Add official Facebook page]</p>
                  )}
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-map">
            <iframe
              title="Map showing the location of Masantol, Pampanga"
              src={contact.mapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              sandbox="allow-scripts allow-same-origin allow-popups"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
