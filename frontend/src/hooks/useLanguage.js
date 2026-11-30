import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_LANGUAGE,
  getLocaleDictionary,
  normalizeLanguage,
  pickLocalizedArray,
  pickLocalizedField,
} from '../i18n';

const STORAGE_KEY = 'portfolio_lang';
const LANG_CHANGE_EVENT = 'portfolio:language-change';

const readInitialLanguage = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeLanguage(saved) : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

export function useLanguage() {
  const [lang, setLangState] = useState(readInitialLanguage);

  useEffect(() => {
    const handleLanguageSync = (event) => {
      const next = normalizeLanguage(event?.detail || readInitialLanguage());
      setLangState(next);
    };

    const handleStorageSync = (event) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        setLangState(normalizeLanguage(event.newValue));
      }
    };

    window.addEventListener(LANG_CHANGE_EVENT, handleLanguageSync);
    window.addEventListener('storage', handleStorageSync);

    return () => {
      window.removeEventListener(LANG_CHANGE_EVENT, handleLanguageSync);
      window.removeEventListener('storage', handleStorageSync);
    };
  }, []);

  const setLang = useCallback((nextLang) => {
    const normalized = normalizeLanguage(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = normalized;
    setLangState(normalized);
    window.dispatchEvent(
      new CustomEvent(LANG_CHANGE_EVENT, { detail: normalized })
    );
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'fr' : 'en');
  }, [lang, setLang]);

  const pick = useCallback(
    (item, baseField, fallback = '') =>
      pickLocalizedField(item, baseField, lang, fallback),
    [lang]
  );

  const pickArray = useCallback(
    (item, baseField) => pickLocalizedArray(item, baseField, lang),
    [lang]
  );

  return {
    lang,
    setLang,
    toggleLang,
    t: getLocaleDictionary(lang),
    pick,
    pickArray,
  };
}

export default useLanguage;