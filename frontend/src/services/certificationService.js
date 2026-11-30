import { apiDelete, apiGet, apiPost, apiPut } from './api';
import { getStoredToken } from './authService';

export const getAllCertifications = ({ includeUnpublished = false } = {}) => {
  const query = includeUnpublished ? '?includeUnpublished=true' : '';
  return apiGet(`/certifications${query}`);
};

export const getCertificationById = (id) => apiGet(`/certifications/${id}`);

export const createCertification = (data, token = getStoredToken()) =>
  apiPost('/certifications', data, { token });

export const updateCertification = (id, data, token = getStoredToken()) =>
  apiPut(`/certifications/${id}`, data, { token });

export const deleteCertification = (id, token = getStoredToken()) =>
  apiDelete(`/certifications/${id}`, { token });

export default {
  getAllCertifications,
  getCertificationById,
  createCertification,
  updateCertification,
  deleteCertification,
};