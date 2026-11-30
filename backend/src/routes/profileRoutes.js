const express = require('express');
const {
  getPublicProfile,
  editProfile,
  uploadAvatar,
  uploadCv,
} = require('../controllers/profileController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const {
  uploadProfileImage,
  uploadCvDocument,
} = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getPublicProfile);

router.put('/', requireAuth, requireAdmin, editProfile);

router.post(
  '/avatar',
  requireAuth,
  requireAdmin,
  uploadProfileImage('avatar'),
  uploadAvatar
);

router.post(
  '/cv',
  requireAuth,
  requireAdmin,
  uploadCvDocument('cv'),
  uploadCv
);

module.exports = router;