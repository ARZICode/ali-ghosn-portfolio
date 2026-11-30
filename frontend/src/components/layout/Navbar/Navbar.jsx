import { useState } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import LanguageSwitcher from '../../common/LanguageSwitcher/LanguageSwitcher';
import './Navbar.css';

export default function Navbar({ onOpenAdmin }) {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCloseMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="layout-navbar">
      <div className="container layout-navbar-inner">
        <a href="#top" className="brand-mark" onClick={handleCloseMenu}>
          {t.brand}
        </a>

        <nav
          id="primary-navigation"
          className={`layout-nav-links ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary Navigation"
        >
          <a href="#experience" className="nav-link" onClick={handleCloseMenu}>
            {t.nav.experience}
          </a>
          <a href="#education" className="nav-link" onClick={handleCloseMenu}>
            {t.nav.education}
          </a>
          <a href="#skills" className="nav-link" onClick={handleCloseMenu}>
            {t.nav.skills}
          </a>
          <a href="#research" className="nav-link" onClick={handleCloseMenu}>
            {t.nav.research}
          </a>
          <a href="#certifications" className="nav-link" onClick={handleCloseMenu}>
            {t.nav.certifications}
          </a>
          <a href="#projects" className="nav-link" onClick={handleCloseMenu}>
            {t.nav.projects}
          </a>
          <a href="#contact" className="nav-link" onClick={handleCloseMenu}>
            {t.nav.contact}
          </a>
        </nav>

        <div className="layout-navbar-actions">
          <LanguageSwitcher />

          <button
            type="button"
            className={`layout-menu-toggle ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="layout-menu-bar" />
            <span className="layout-menu-bar" />
            <span className="layout-menu-bar" />
          </button>
        </div>
      </div>
    </header>
  );
}