const toValidDate = (value) => {
  if (!value) return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }

  const raw = String(value).trim();
  if (!raw) return null;

  const isoDateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (isoDateOnly) {
    const year = Number(isoDateOnly[1]);
    const month = Number(isoDateOnly[2]) - 1;
    const day = Number(isoDateOnly[3]);
    const utcDate = new Date(Date.UTC(year, month, day));
    return Number.isNaN(utcDate.getTime()) ? null : utcDate;
  }

  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const getLocale = (lang = 'en') => (lang === 'fr' ? 'fr-FR' : 'en-US');

export const formatDate = (value, lang = 'en', options = {}) => {
  const date = toValidDate(value);
  if (!date) return '';

  const locale = getLocale(lang);
  const hasCustomOptions = Object.keys(options).length > 0;
  const fmtOptions = hasCustomOptions
    ? { timeZone: 'UTC', ...options }
    : {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
      };

  return new Intl.DateTimeFormat(locale, fmtOptions).format(date);
};

export const formatMonthYear = (value, lang = 'en') => {
  const date = toValidDate(value);
  if (!date) return '';

  return new Intl.DateTimeFormat(getLocale(lang), {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(date);
};

export const formatDateRange = (
  startDate,
  endDate,
  { isCurrent = false, lang = 'en', presentLabel = '' } = {}
) => {
  const startLabel = formatMonthYear(startDate, lang);
  if (!startLabel) return '';

  const resolvedPresent =
    presentLabel || (lang === 'fr' ? 'Présent' : 'Present');

  if (isCurrent) {
    return `${startLabel} — ${resolvedPresent}`;
  }

  const endLabel = formatMonthYear(endDate, lang);
  if (!endLabel) return startLabel;

  return `${startLabel} — ${endLabel}`;
};

export const formatYearRange = (
  startYear,
  endYear,
  { isCurrent = false, lang = 'en', presentLabel = '' } = {}
) => {
  const start =
    startYear !== undefined && startYear !== null && String(startYear).trim() !== ''
      ? String(startYear).trim()
      : '';
  if (!start) return '';

  const resolvedPresent =
    presentLabel || (lang === 'fr' ? 'Présent' : 'Present');

  if (isCurrent) {
    return `${start} — ${resolvedPresent}`;
  }

  const end =
    endYear !== undefined && endYear !== null && String(endYear).trim() !== ''
      ? String(endYear).trim()
      : '';

  return end ? `${start} — ${end}` : start;
};

export const toDateInputValue = (value) => {
  const date = toValidDate(value);
  if (!date) return '';
  return date.toISOString().slice(0, 10);
};