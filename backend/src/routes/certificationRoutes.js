const express = require('express');
const router = express.Router();
const certificationController = require('../controllers/certificationController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const { requireFields, requirePositiveIntParam } = require('../middleware/validateMiddleware');

router.get('/', certificationController.listCertifications);
router.get('/:id', requirePositiveIntParam('id'), certificationController.getCertification);

router.post(
  '/',
  requireAuth,
  requireAdmin,
  requireFields(['title_en', 'title_fr', 'issuer_en', 'issuer_fr']),
  certificationController.createCertification
);

router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  certificationController.updateCertification
);

router.delete(
  '/:id',
  requireAuth,
  requireAdmin,
  requirePositiveIntParam('id'),
  certificationController.deleteCertification
);

module.exports = router;