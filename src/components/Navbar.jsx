import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { CAFE_INFO, NAV_LINKS } from '../data/cafeData';
import './Navbar.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label="Cappuccino Cafe Home">
          <span className="navbar__wordmark">{CAFE_INFO.brandWordmark}</span>
          <span className="navbar__location">Ongole</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary Navigation">
          <ul className="navbar__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="navbar__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a href="#menu" className="btn btn--primary navbar__cta">
            Explore Menu
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer__inner container">
          <p className="mobile-drawer__eyebrow">Navigation</p>
          <ul className="mobile-drawer__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mobile-drawer__link"
                  onClick={handleLinkClick}
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer__footer">
            <a
              href="#menu"
              className="btn btn--tan mobile-drawer__cta"
              onClick={handleLinkClick}
              tabIndex={mobileOpen ? 0 : -1}
            >
              Explore Menu
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="mobile-drawer__meta">
              <p>{CAFE_INFO.hours.label}</p>
              <p>{CAFE_INFO.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
