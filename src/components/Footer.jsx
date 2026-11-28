import { Link } from 'react-router-dom'
import { navLinks, town, contact } from '../data/siteContent.js'
import './Footer.css'

// Read once when the site loads
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__name">{town.officialName}</p>
          <p className="footer__motto">“{town.motto}”</p>
          <p>
            The Seafood Capital of Pampanga — the southernmost town of the
            province, where the Pampanga River meets Manila Bay.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="footer__heading">Explore</h2>
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__heading">Visit Us</h2>
          <p>{contact.office}</p>
          <p>{contact.address}</p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>
            © {year} Municipality of {town.name}, {town.province}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
