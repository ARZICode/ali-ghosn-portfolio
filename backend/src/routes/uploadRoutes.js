const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const { uploadProfileImage, uploadCvDocument } = require('../middleware/uploadMiddleware');

router.post(
  '/image',
  requireAuth,
  requireAdmin,
  uploadProfileImage('image'),
  uploadController.uploadImage
);

router.post(
  '/document',
  requireAuth,
  requireAdmin,
  uploadCvDocument('document'),
  uploadController.uploadDocument
);

module.exports = router;