import { useEffect, useId, useState } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import LanguageSwitcher from '../../common/LanguageSwitcher/LanguageSwitcher';
import Button from '../../common/Button/Button';
import './AdminLayout.css';

const DEFAULT_SECTIONS = [
  { key: 'profile', label: 'Profile & Files' },
  { key: 'experiences', label: 'Experience' },
  { key: 'education', label: 'Education' },
  { key: 'skills', label: 'Skills' },
  { key: 'certifications', label: 'Certifications' },
  { key: 'research', label: 'Research' },
  { key: 'projects', label: 'Projects' },
  { key: 'messages', label: 'Messages' },
];

export default function AdminLayout({
  sections = DEFAULT_SECTIONS,
  activeSection = 'profile',
  onSelectSection,
  onLogout,
  onExitAdmin,
  adminEmail = '',
  children,
}) {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const navId = useId();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 860) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSelect = (key) => {
    if (onSelectSection) {
      onSelectSection(key);
    }
    setMenuOpen(false);
  };

  return (
    <div className="admin-layout">
      <header className="admin-topbar">
        <div className="container admin-topbar-inner">
          <div className="admin-brand-group">
            <span className="brand-mark">{t.brand}</span>
            <span className="admin-pill">Admin Console</span>
            {adminEmail && <span className="admin-user-email">{adminEmail}</span>}
          </div>

          <div className="admin-topbar-actions">
            <LanguageSwitcher />
            {onExitAdmin && (
              <Button variant="secondary" size="sm" onClick={onExitAdmin}>
                View Portfolio
              </Button>
            )}
            {onLogout && (
              <Button variant="ghost" size="sm" onClick={onLogout}>
                Logout
              </Button>
            )}
          </div>
        </div>
      </header>

      <div className="container admin-shell">
        <aside className="admin-sidebar" aria-label="Admin Sections">
          <div className="admin-mobile-bar">
            <span className="admin-mobile-title">Sections</span>
            <button
              type="button"
              className="admin-hamburger-btn"
              aria-expanded={menuOpen}
              aria-controls={navId}
              aria-label={menuOpen ? 'Close sections menu' : 'Open sections menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className={`admin-hamburger-box ${menuOpen ? 'is-open' : ''}`}>
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>

          <div
            id={navId}
            className={`admin-nav-drawer ${menuOpen ? 'is-open' : ''}`}
          >
            <nav className="admin-nav-list">
              {sections.map((sec) => {
                const isActive = sec.key === activeSection;
                return (
                  <button
                    key={sec.key}
                    type="button"
                    className={`admin-nav-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleSelect(sec.key)}
                  >
                    <span>{sec.label}</span>
                    {typeof sec.badgeCount === 'number' && sec.badgeCount > 0 && (
                      <span className="admin-nav-count">{sec.badgeCount}</span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <section className="admin-main" aria-label="Admin Workspace">
          {children}
        </section>
      </div>
    </div>
  );
}