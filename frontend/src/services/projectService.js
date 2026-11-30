import { apiDelete, apiGet, apiPost, apiPut } from './api';
import { getStoredToken } from './authService';

export const getAllProjects = ({ includeUnpublished = false } = {}) => {
  const query = includeUnpublished ? '?includeUnpublished=true' : '';
  return apiGet(`/projects${query}`);
};

export const getProjectBySlug = (slug) => apiGet(`/projects/${slug}`);

export const createProject = (data, token = getStoredToken()) =>
  apiPost('/projects', data, { token });

export const updateProject = (id, data, token = getStoredToken()) =>
  apiPut(`/projects/${id}`, data, { token });

export const deleteProject = (id, token = getStoredToken()) =>
  apiDelete(`/projects/${id}`, { token });

export default {
  getAllProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
};