import { useState } from 'react'
import NavLink from './NavLink.jsx'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const toggleMenu = () => setMenuOpen((open) => !open)

  return (
    <>
      <header className="site-header">
        <nav className="navbar" aria-label="Primary navigation">
          <a href="#home" className="brand" aria-label="Amber and Oak Café, Home">
            <span className="logo">
              <i className="fa-solid fa-mug-saucer" aria-hidden="true"></i>
              <span className="logo-steam" aria-hidden="true"></span>
            </span>
            <span className="brand-name">
              Amber<em>&amp;</em>Oak
            </span>
          </a>

          <ul
            className={menuOpen ? 'nav-links is-open' : 'nav-links'}
            id="navLinks"
          >
            {links.map((link) => (
              <NavLink
                key={link.id}
                href={`#${link.id}`}
                label={link.label}
                isActive={link.id === 'home'} // hard-coded for now; next chunk
                onClick={closeMenu}
              />
            ))}
          </ul>

          <div className="nav-actions">
            <button className="btn btn-dark btn-sm ripple" type="button">
              <i className="fa-regular fa-calendar-check" aria-hidden="true"></i>
              <span>Reservation</span>
            </button>
            <button
              className="hamburger"
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="navLinks"
              onClick={toggleMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      </header>

      <div
        className={menuOpen ? 'nav-overlay is-visible' : 'nav-overlay'}
        onClick={closeMenu}
      ></div>
    </>
  )
}

export default Navbar