import { useLanguage } from '../../../hooks/useLanguage';
import './Footer.css';

export default function Footer({ profile }) {
  const { lang, t } = useLanguage();
  const year = new Date().getFullYear();
  const name = profile?.full_name || t.brand;

  const builtByLabel =
    lang === 'fr'
      ? 'Conçu et développé par '
      : 'Designed & Developed by ';

  return (
    <footer className="layout-footer footer">
      <div className="container layout-footer-inner">
        <p className="footer-copyright">
          © {year} {name}. {lang === 'fr' ? 'Tous droits réservés.' : 'All Rights Reserved.'}
        </p>
        <p className="footer-credit">
          {builtByLabel}
          <a
            href="https://arzicodesite.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-brand-link"
          >
            ARZICode.lb
          </a>
        </p>
        <a
          href="https://instagram.com/arzicode.lb"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social-link"
          aria-label="ARZICode.lb on Instagram"
        >
          <svg
            className="footer-social-icon"
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          <span>@arzicode.lb</span>
        </a>
      </div>
    </footer>
  );
}