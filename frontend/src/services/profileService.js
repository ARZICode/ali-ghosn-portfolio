import { apiGet, apiPost, apiPut } from './api';
import { getStoredToken } from './authService';

export const getProfile = () => apiGet('/profile');

export const updateProfile = (data, token = getStoredToken()) =>
  apiPut('/profile', data, { token });

export const uploadAvatar = (file, token = getStoredToken()) => {
  const formData = new FormData();
  formData.append('avatar', file);
  return apiPost('/profile/avatar', formData, { token });
};

export const uploadCv = (file, token = getStoredToken()) => {
  const formData = new FormData();
  formData.append('cv', file);
  return apiPost('/profile/cv', formData, { token });
};

export const uploadImageFile = (file, folder = 'uploads', token = getStoredToken()) => {
  const formData = new FormData();
  formData.append('image', file);
  if (folder) {
    formData.append('folder', folder);
  }
  return apiPost('/uploads/image', formData, { token });
};

export const uploadDocumentFile = (
  file,
  folder = 'documents',
  token = getStoredToken()
) => {
  const formData = new FormData();
  formData.append('document', file);
  if (folder) {
    formData.append('folder', folder);
  }
  return apiPost('/uploads/document', formData, { token });
};

export default {
  getProfile,
  updateProfile,
  uploadAvatar,
  uploadCv,
  uploadImageFile,
  uploadDocumentFile,
};