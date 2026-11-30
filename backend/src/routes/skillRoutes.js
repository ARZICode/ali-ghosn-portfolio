const express = require('express');
const router = express.Router();
const skillController = require('../controllers/skillController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const { requireFields, requirePositiveIntParam } = require('../middleware/validateMiddleware');

router.get('/', skillController.listSkillsGrouped);
router.get('/items', skillController.listSkills);
router.get('/categories', skillController.listCategories);

router.post(
  '/categories',
  requireAuth,
  requireAdmin,
  requireFields(['name_en', 'name_fr']),
  skillController.createCategory
);

router.put(
  '/categories/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  skillController.updateCategory
);

router.delete(
  '/categories/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  skillController.deleteCategory
);

router.post(
  '/items',
  requireAuth,
  requireAdmin,
  requireFields(['category_id', 'name_en', 'name_fr']),
  skillController.createSkill
);

router.put(
  '/items/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  skillController.updateSkill
);

router.delete(
  '/items/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  skillController.deleteSkill
);

module.exports = router;