import { apiDelete, apiGet, apiPost, apiPut } from './api';
import { getStoredToken } from './authService';

export const getGroupedSkills = ({ includeUnpublished = false } = {}) => {
  const query = includeUnpublished ? '?includeUnpublished=true' : '';
  return apiGet(`/skills${query}`);
};

export const getSkillCategories = ({ includeUnpublished = false } = {}) => {
  const query = includeUnpublished ? '?includeUnpublished=true' : '';
  return apiGet(`/skills/categories${query}`);
};

export const createSkillCategory = (data, token = getStoredToken()) =>
  apiPost('/skills/categories', data, { token });

export const updateSkillCategory = (id, data, token = getStoredToken()) =>
  apiPut(`/skills/categories/${id}`, data, { token });

export const deleteSkillCategory = (id, token = getStoredToken()) =>
  apiDelete(`/skills/categories/${id}`, { token });

export const getAllSkills = ({
  includeUnpublished = false,
  categoryId = null,
} = {}) => {
  const params = new URLSearchParams();
  if (includeUnpublished) params.set('includeUnpublished', 'true');
  if (categoryId) params.set('categoryId', String(categoryId));
  const qs = params.toString();
  return apiGet(`/skills/items${qs ? `?${qs}` : ''}`);
};

export const createSkill = (data, token = getStoredToken()) =>
  apiPost('/skills/items', data, { token });

export const updateSkill = (id, data, token = getStoredToken()) =>
  apiPut(`/skills/items/${id}`, data, { token });

export const deleteSkill = (id, token = getStoredToken()) =>
  apiDelete(`/skills/items/${id}`, { token });

export default {
  getGroupedSkills,
  getSkillCategories,
  createSkillCategory,
  updateSkillCategory,
  deleteSkillCategory,
  getAllSkills,
  createSkill,
  updateSkill,
  deleteSkill,
};