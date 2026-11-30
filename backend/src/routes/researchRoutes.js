const express = require('express');
const router = express.Router();
const researchController = require('../controllers/researchController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const { requireFields, requirePositiveIntParam } = require('../middleware/validateMiddleware');

router.get('/', researchController.listResearch);
router.get('/:id', requirePositiveIntParam('id'), researchController.getResearch);

router.post(
  '/',
  requireAuth,
  requireAdmin,
  requireFields(['title_en', 'title_fr', 'abstract_en', 'abstract_fr']),
  researchController.createResearch
);

router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  researchController.updateResearch
);

router.delete(
  '/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  researchController.deleteResearch
);

module.exports = router;