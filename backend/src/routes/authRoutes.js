const express = require('express');
const { login, getMe } = require('../controllers/authController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/login', login);
router.get('/me', requireAuth, requireAdmin, getMe);

module.exports = router;