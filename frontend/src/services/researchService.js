import { apiDelete, apiGet, apiPost, apiPut } from './api';
import { getStoredToken } from './authService';

export const getAllResearch = ({ includeUnpublished = false } = {}) => {
  const query = includeUnpublished ? '?includeUnpublished=true' : '';
  return apiGet(`/research${query}`);
};

export const getResearchById = (id) => apiGet(`/research/${id}`);

export const createResearch = (data, token = getStoredToken()) =>
  apiPost('/research', data, { token });

export const updateResearch = (id, data, token = getStoredToken()) =>
  apiPut(`/research/${id}`, data, { token });

export const deleteResearch = (id, token = getStoredToken()) =>
  apiDelete(`/research/${id}`, { token });

export default {
  getAllResearch,
  getResearchById,
  createResearch,
  updateResearch,
  deleteResearch,
};