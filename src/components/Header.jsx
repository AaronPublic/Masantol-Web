import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { List, X } from '@phosphor-icons/react'
import { navLinks } from '../data/siteContent.js'
import logo from '../assets/images/logo-turismo.jpg'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__brand" onClick={closeMenu}>
          <img src={logo} alt="" width="44" height="44" className="header__logo" />
          <span>
            <strong>Masantol</strong>
            <small>Pampanga</small>
          </span>
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} aria-hidden="true" /> : <List size={28} aria-hidden="true" />}
        </button>

        <nav
          id="main-nav"
          aria-label="Main"
          className={menuOpen ? 'header__nav is-open' : 'header__nav'}
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} onClick={closeMenu}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
