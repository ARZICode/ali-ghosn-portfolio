const express = require('express');
const {
  submitMessage,
  listMessages,
  setMessageReadStatus,
  removeMessage,
} = require('../controllers/messageController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', submitMessage);

router.get('/', requireAuth, requireAdmin, listMessages);
router.patch('/:id/read', requireAuth, requireAdmin, setMessageReadStatus);
router.delete('/:id', requireAuth, requireAdmin, removeMessage);

module.exports = router;