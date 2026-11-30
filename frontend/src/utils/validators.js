const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0;

export const isValidEmail = (value) => {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && EMAIL_REGEX.test(trimmed);
};

export const isValidUrl = (value, { allowEmpty = true } = {}) => {
  if (value === undefined || value === null || String(value).trim() === '') {
    return allowEmpty;
  }

  try {
    const parsed = new URL(String(value).trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const isValidYear = (value, { min = 1900, max = 2100, allowEmpty = false } = {}) => {
  if (value === undefined || value === null || String(value).trim() === '') {
    return allowEmpty;
  }
  const num = Number(value);
  return Number.isInteger(num) && num >= min && num <= max;
};

export const parseStringList = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

export const collectMissingFields = (data = {}, requiredFields = []) => {
  return requiredFields.filter((field) => {
    const val = data[field];
    if (val === undefined || val === null) return true;
    if (Array.isArray(val)) return val.length === 0;
    if (typeof val === 'string') return val.trim() === '';
    return false;
  });
};

export const validateContactForm = ({
  sender_name = '',
  sender_email = '',
  message = '',
} = {}) => {
  const errors = {};

  if (!isNonEmptyString(sender_name)) {
    errors.sender_name = 'Name is required.';
  }

  if (!isNonEmptyString(sender_email)) {
    errors.sender_email = 'Email is required.';
  } else if (!isValidEmail(sender_email)) {
    errors.sender_email = 'Please enter a valid email address.';
  }

  if (!isNonEmptyString(message)) {
    errors.message = 'Message is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateLoginForm = ({ email = '', password = '' } = {}) => {
  const errors = {};

  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid admin email.';
  }

  if (!isNonEmptyString(password)) {
    errors.password = 'Password is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};