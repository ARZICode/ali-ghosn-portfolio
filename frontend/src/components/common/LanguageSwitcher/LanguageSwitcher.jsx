import { useLanguage } from '../../../hooks/useLanguage';
import './LanguageSwitcher.css';

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`ui-lang-switcher ${className}`.trim()}
      role="group"
      aria-label="Language Selector"
    >
      <button
        type="button"
        className={`ui-lang-btn ${lang === 'en' ? 'is-active' : ''}`}
        onClick={() => setLang('en')}
      >
        EN
      </button>
      <button
        type="button"
        className={`ui-lang-btn ${lang === 'fr' ? 'is-active' : ''}`}
        onClick={() => setLang('fr')}
      >
        FR
      </button>
    </div>
  );
}