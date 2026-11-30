import { apiGet, apiPost } from './api';

const TOKEN_STORAGE_KEY = 'ali_ghosn_admin_token';

export const getStoredToken = () => {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
};

export const setStoredToken = (token) => {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
};

export const clearStoredToken = () => {
  setStoredToken('');
};

export const login = async ({ email, password }) => {
  const res = await apiPost('/auth/login', { email, password });
  const token = res?.data?.token || '';
  if (token) {
    setStoredToken(token);
  }
  return res;
};

export const getCurrentUser = async (token = getStoredToken()) => {
  return apiGet('/auth/me', { token });
};

export const logout = () => {
  clearStoredToken();
};

export default {
  getStoredToken,
  setStoredToken,
  clearStoredToken,
  login,
  getCurrentUser,
  logout,
};