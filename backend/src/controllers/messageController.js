const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const {
  createMessage,
  getAllMessages,
  markMessageRead,
  deleteMessage,
} = require('../models/messageModel');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const parseNumericId = (rawId) => {
  if (!/^\d+$/.test(String(rawId || '').trim())) {
    throw ApiError.badRequest('Invalid message ID');
  }
  return Number(rawId);
};

const normalizeLanguage = (rawLang) => {
  if (typeof rawLang !== 'string') return 'en';
  const cleaned = rawLang.trim().toLowerCase();
  return cleaned === 'fr' ? 'fr' : 'en';
};

const submitMessage = asyncHandler(async (req, res) => {
  const { sender_name, sender_email, subject, message, language } = req.body || {};

  if (!sender_name || typeof sender_name !== 'string' || sender_name.trim() === '') {
    throw ApiError.badRequest('Your name is required');
  }

  if (
    !sender_email ||
    typeof sender_email !== 'string' ||
    !EMAIL_REGEX.test(sender_email.trim())
  ) {
    throw ApiError.badRequest('A valid email address is required');
  }

  if (!message || typeof message !== 'string' || message.trim() === '') {
    throw ApiError.badRequest('Message content is required');
  }

  const cleanName = sender_name.trim();
  const cleanEmail = sender_email.trim().toLowerCase();
  const cleanSubject =
    typeof subject === 'string' && subject.trim()
      ? subject.trim().slice(0, 220)
      : `Portfolio Inquiry from ${cleanName}`;
  const cleanMessage = message.trim();
  const cleanLang = normalizeLanguage(language);

  const created = await createMessage({
    sender_name: cleanName,
    sender_email: cleanEmail,
    subject: cleanSubject,
    message: cleanMessage,
    language: cleanLang,
  });

  res.status(201).json({
    success: true,
    message: 'Message sent successfully',
    data: {
      message: created,
    },
  });
});

const listMessages = asyncHandler(async (req, res) => {
  const { unread } = req.query || {};
  const unreadOnly = unread === 'true' || unread === '1';

  const messages = await getAllMessages({ unreadOnly });

  res.status(200).json({
    success: true,
    data: {
      messages,
    },
  });
});

const setMessageReadStatus = asyncHandler(async (req, res) => {
  const id = parseNumericId(req.params.id);
  const { is_read } = req.body || {};
  const nextState = typeof is_read === 'boolean' ? is_read : true;

  const updated = await markMessageRead(id, nextState);
  if (!updated) {
    throw ApiError.notFound('Message not found');
  }

  res.status(200).json({
    success: true,
    message: nextState ? 'Message marked as read' : 'Message marked as unread',
    data: {
      message: updated,
    },
  });
});

const removeMessage = asyncHandler(async (req, res) => {
  const id = parseNumericId(req.params.id);
  const deleted = await deleteMessage(id);

  if (!deleted) {
    throw ApiError.notFound('Message not found');
  }

  res.status(200).json({
    success: true,
    message: 'Message deleted successfully',
    data: {
      id: deleted.id,
    },
  });
});

module.exports = {
  submitMessage,
  listMessages,
  setMessageReadStatus,
  removeMessage,
};