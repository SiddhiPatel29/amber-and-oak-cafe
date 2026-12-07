import { useEffect, useState } from 'react'
import NavLink from './NavLink.jsx'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
]

function Navbar({ onReserve }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('home')

  const closeMenu = () => setMenuOpen(false)
  const toggleMenu = () => setMenuOpen((open) => !open)

  // Effect 1: blur the header once the page has been scrolled a little.
  // Scrolling happens outside React, so we subscribe to it here.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll() // set the right value immediately, in case the page loads already scrolled
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll) // cleanup
  }, [])

  // Effect 2: while the mobile menu is open, Escape closes it and the page
  // behind it can't scroll. Re-runs whenever menuOpen changes.
  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Effect 3: highlight the link for the section that's in the middle of the screen.
  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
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
                isActive={link.id === activeId}
                onClick={closeMenu}
              />
            ))}
          </ul>

          <div className="nav-actions">
            <button className="btn btn-dark btn-sm ripple" type="button" onClick={onReserve}>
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