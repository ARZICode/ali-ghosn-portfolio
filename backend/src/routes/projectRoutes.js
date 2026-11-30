const express = require('express');
const {
  listProjects,
  getProject,
  addProject,
  editProject,
  removeProject,
} = require('../controllers/projectController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', listProjects);
router.get('/:identifier', getProject);

router.post('/', requireAuth, requireAdmin, addProject);
router.put('/:id', requireAuth, requireAdmin, editProject);
router.delete('/:id', requireAuth, requireAdmin, removeProject);

module.exports = router;