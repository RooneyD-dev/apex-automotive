import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { dealership } from '../../data/dealership'
import { useUIStore } from '../../store/useUIStore'
import { Logo } from './Logo'
import './navbar.css'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const menuOpen = useUIStore((s) => s.menuOpen)
  const setMenuOpen = useUIStore((s) => s.setMenuOpen)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, setMenuOpen])

  useEffect(() => {
    document.body.classList.toggle('is-locked', menuOpen)
    return () => document.body.classList.remove('is-locked')
  }, [menuOpen])

  return (
    <>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-menu-open' : ''}`}>
        <div className="nav__inner container">
          <Logo onClick={() => setMenuOpen(false)} />

          <nav className="nav__links" aria-label="Primary navigation">
            {dealership.navigation.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
              >
                <span className="nav__index">0{i + 1}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <Link to="/contact" className="nav__cta">
              Enquire <span aria-hidden="true">↗</span>
            </Link>
            <button
              className={`nav__burger${menuOpen ? ' is-active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`menu-overlay${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="menu-overlay__inner container">
          <nav aria-label="Mobile navigation">
            {dealership.navigation.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className="menu-overlay__link"
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className="menu-overlay__index">0{i + 1}</span>
                <span className="menu-overlay__label">{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="menu-overlay__foot">
            <span>{dealership.contact.email}</span>
            <span>{dealership.contact.hours}</span>
          </div>
        </div>
      </div>
    </>
  )
}
