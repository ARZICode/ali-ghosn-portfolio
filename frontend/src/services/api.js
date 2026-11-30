const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const buildHeaders = (options = {}, isMultipart = false) => {
  const headers = { ...(options.headers || {}) };

  if (!isMultipart && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (options.token && !headers.Authorization) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  return headers;
};

const parseResponseBody = async (response) => {
  try {
    return await response.json();
  } catch {
    return null;
  }
};

export const apiRequest = async (endpoint, options = {}) => {
  const { token, headers: customHeaders, body, ...rest } = options;
  const isFormData =
    typeof FormData !== 'undefined' && body instanceof FormData;

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...rest,
    headers: buildHeaders({ token, headers: customHeaders }, isFormData),
    body,
  });

  const payload = await parseResponseBody(response);

  if (!response.ok) {
    const message =
      (payload && payload.message) ||
      `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.payload = payload;
    throw error;
  }

  return payload;
};

export const apiGet = (endpoint, options = {}) =>
  apiRequest(endpoint, { ...options, method: 'GET' });

export const apiPost = (endpoint, data, options = {}) =>
  apiRequest(endpoint, {
    ...options,
    method: 'POST',
    body: data instanceof FormData ? data : JSON.stringify(data ?? {}),
  });

export const apiPut = (endpoint, data, options = {}) =>
  apiRequest(endpoint, {
    ...options,
    method: 'PUT',
    body: JSON.stringify(data ?? {}),
  });

export const apiPatch = (endpoint, data, options = {}) =>
  apiRequest(endpoint, {
    ...options,
    method: 'PATCH',
    body: JSON.stringify(data ?? {}),
  });

export const apiDelete = (endpoint, options = {}) =>
  apiRequest(endpoint, { ...options, method: 'DELETE' });

export const portfolioApi = {
  getProfile: () => apiGet('/profile'),
  getExperiences: (params = '') => apiGet(`/experiences${params}`),
  getEducation: (params = '') => apiGet(`/education${params}`),
  getSkills: (params = '') => apiGet(`/skills${params}`),
  getResearch: (params = '') => apiGet(`/research${params}`),
  getCertifications: (params = '') => apiGet(`/certifications${params}`),
  getProjects: (params = '') => apiGet(`/projects${params}`),
  sendMessage: (data) => apiPost('/messages', data),
};

export default {
  request: apiRequest,
  get: apiGet,
  post: apiPost,
  put: apiPut,
  patch: apiPatch,
  delete: apiDelete,
  portfolioApi,
};