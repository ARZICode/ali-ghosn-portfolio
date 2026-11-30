import { apiDelete, apiGet, apiPost, apiPut } from './api';
import { getStoredToken } from './authService';

export const getAllEducation = ({ includeUnpublished = false } = {}) => {
  const query = includeUnpublished ? '?includeUnpublished=true' : '';
  return apiGet(`/education${query}`);
};

export const getEducationById = (id) => apiGet(`/education/${id}`);

export const createEducation = (data, token = getStoredToken()) =>
  apiPost('/education', data, { token });

export const updateEducation = (id, data, token = getStoredToken()) =>
  apiPut(`/education/${id}`, data, { token });

export const deleteEducation = (id, token = getStoredToken()) =>
  apiDelete(`/education/${id}`, { token });

export default {
  getAllEducation,
  getEducationById,
  createEducation,
  updateEducation,
  deleteEducation,
};