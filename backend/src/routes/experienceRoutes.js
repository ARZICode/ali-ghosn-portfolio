const express = require('express');
const router = express.Router();
const experienceController = require('../controllers/experienceController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const { requireFields, requirePositiveIntParam } = require('../middleware/validateMiddleware');

router.get('/', experienceController.listExperiences);
router.get('/:id', requirePositiveIntParam('id'), experienceController.getExperience);

router.post(
  '/',
  requireAuth,
  requireAdmin,
  requireFields(['company_en', 'company_fr', 'role_en', 'role_fr', 'start_date']),
  experienceController.createExperience
);

router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  experienceController.updateExperience
);

router.delete(
  '/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  experienceController.deleteExperience
);

module.exports = router;