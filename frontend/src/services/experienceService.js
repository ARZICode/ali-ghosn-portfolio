import { apiDelete, apiGet, apiPost, apiPut } from './api';
import { getStoredToken } from './authService';

export const getAllExperiences = ({ includeUnpublished = false } = {}) => {
  const query = includeUnpublished ? '?includeUnpublished=true' : '';
  return apiGet(`/experiences${query}`);
};

export const getExperienceById = (id) => apiGet(`/experiences/${id}`);

export const createExperience = (data, token = getStoredToken()) =>
  apiPost('/experiences', data, { token });

export const updateExperience = (id, data, token = getStoredToken()) =>
  apiPut(`/experiences/${id}`, data, { token });

export const deleteExperience = (id, token = getStoredToken()) =>
  apiDelete(`/experiences/${id}`, { token });

export default {
  getAllExperiences,
  getExperienceById,
  createExperience,
  updateExperience,
  deleteExperience,
};