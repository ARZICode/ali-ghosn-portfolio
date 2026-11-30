import { apiDelete, apiGet, apiPatch, apiPost } from './api';
import { getStoredToken } from './authService';

export const sendContactMessage = (data) => apiPost('/messages', data);

export const getAllMessages = (token = getStoredToken()) =>
  apiGet('/messages', { token });

export const markMessageRead = (id, isRead = true, token = getStoredToken()) =>
  apiPatch(`/messages/${id}/read`, { is_read: isRead }, { token });

export const deleteMessage = (id, token = getStoredToken()) =>
  apiDelete(`/messages/${id}`, { token });

export default {
  sendContactMessage,
  getAllMessages,
  markMessageRead,
  deleteMessage,
};