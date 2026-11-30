import en from './locales/en.json';
import fr from './locales/fr.json';

export const SUPPORTED_LANGUAGES = ['en', 'fr'];
export const DEFAULT_LANGUAGE = 'en';

export const locales = {
  en,
  fr,
};

export const normalizeLanguage = (lang) => (lang === 'fr' ? 'fr' : 'en');

export const getLocaleDictionary = (lang) => locales[normalizeLanguage(lang)];

export const pickLocalizedField = (item, baseField, lang = 'en', fallback = '') => {
  if (!item || !baseField) return fallback;
  const activeLang = normalizeLanguage(lang);
  const secondaryLang = activeLang === 'en' ? 'fr' : 'en';

  const primaryVal = item[`${baseField}_${activeLang}`];
  if (typeof primaryVal === 'string' && primaryVal.trim() !== '') {
    return primaryVal;
  }

  const secondaryVal = item[`${baseField}_${secondaryLang}`];
  if (typeof secondaryVal === 'string' && secondaryVal.trim() !== '') {
    return secondaryVal;
  }

  const baseVal = item[baseField];
  if (typeof baseVal === 'string' && baseVal.trim() !== '') {
    return baseVal;
  }

  return fallback;
};

export const pickLocalizedArray = (item, baseField, lang = 'en') => {
  if (!item || !baseField) return [];
  const activeLang = normalizeLanguage(lang);
  const secondaryLang = activeLang === 'en' ? 'fr' : 'en';

  const primaryArr = item[`${baseField}_${activeLang}`];
  if (Array.isArray(primaryArr) && primaryArr.length > 0) {
    return primaryArr;
  }

  const secondaryArr = item[`${baseField}_${secondaryLang}`];
  if (Array.isArray(secondaryArr) && secondaryArr.length > 0) {
    return secondaryArr;
  }

  return Array.isArray(item[baseField]) ? item[baseField] : [];
};

export default locales;