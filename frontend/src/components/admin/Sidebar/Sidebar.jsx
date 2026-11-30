import { useEffect, useId, useState } from 'react';
import './Sidebar.css';

export default function Sidebar({
  items = [],
  activeKey = '',
  onSelect,
  footer = null,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const navId = useId();
  const activeItem = items.find((item) => item.key === activeKey);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 860) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleItemClick = (key) => {
    if (onSelect) {
      onSelect(key);
    }
    setIsOpen(false);
  };

  return (
    <aside className="adm-sidebar" aria-label="Admin Navigation">
      <div className="adm-sidebar-mobile-bar">
        <span className="adm-sidebar-current">
          {activeItem ? activeItem.label : 'Menu'}
        </span>
        <button
          type="button"
          className="adm-hamburger-btn"
          aria-expanded={isOpen}
          aria-controls={navId}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className={`adm-hamburger-lines ${isOpen ? 'is-open' : ''}`}>
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        id={navId}
        className={`adm-sidebar-collapse ${isOpen ? 'is-open' : ''}`}
      >
        <nav className="adm-sidebar-nav">
          {items.map((item) => {
            const isActive = item.key === activeKey;
            return (
              <button
                key={item.key}
                type="button"
                className={`adm-sidebar-link ${isActive ? 'is-active' : ''}`}
                onClick={() => handleItemClick(item.key)}
              >
                <span className="adm-sidebar-label">{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="adm-sidebar-badge">{item.badge}</span>
                )}
              </button>
            );
          })}
        </nav>

        {footer && <div className="adm-sidebar-footer">{footer}</div>}
      </div>
    </aside>
  );
}