const express = require('express');
const router = express.Router();
const educationController = require('../controllers/educationController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const { requireFields, requirePositiveIntParam } = require('../middleware/validateMiddleware');

router.get('/', educationController.listEducation);
router.get('/:id', requirePositiveIntParam('id'), educationController.getEducation);

router.post(
  '/',
  requireAuth,
  requireAdmin,
  requireFields([
    'institution_en',
    'institution_fr',
    'degree_en',
    'degree_fr',
    'field_en',
    'field_fr',
    'start_year',
  ]),
  educationController.createEducation
);

router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  educationController.updateEducation
);

router.delete(
  '/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  educationController.deleteEducation
);

module.exports = router;