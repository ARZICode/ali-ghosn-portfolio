const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const certificationModel = require('../models/certificationModel');

const parseId = (rawId) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ApiError(400, 'Invalid certification ID');
  }
  return id;
};

const listCertifications = asyncHandler(async (req, res) => {
  const includeUnpublished = req.query.includeUnpublished === 'true';
  const certifications = await certificationModel.getAllCertifications({ includeUnpublished });

  res.status(200).json({
    success: true,
    data: { certifications },
  });
});

const getCertification = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const certification = await certificationModel.getCertificationById(id);

  if (!certification) {
    throw new ApiError(404, 'Certification not found');
  }

  res.status(200).json({
    success: true,
    data: { certification },
  });
});

const createCertification = asyncHandler(async (req, res) => {
  const { title_en, title_fr, issuer_en, issuer_fr } = req.body;

  if (!title_en || !title_fr || !issuer_en || !issuer_fr) {
    throw new ApiError(400, 'title_en, title_fr, issuer_en, and issuer_fr are required');
  }

  const certification = await certificationModel.createCertification(req.body);

  res.status(201).json({
    success: true,
    message: 'Certification created successfully',
    data: { certification },
  });
});

const updateCertification = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const certification = await certificationModel.updateCertification(id, req.body);

  if (!certification) {
    throw new ApiError(404, 'Certification not found');
  }

  res.status(200).json({
    success: true,
    message: 'Certification updated successfully',
    data: { certification },
  });
});

const deleteCertification = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const deleted = await certificationModel.deleteCertification(id);

  if (!deleted) {
    throw new ApiError(404, 'Certification not found');
  }

  res.status(200).json({
    success: true,
    message: 'Certification deleted successfully',
  });
});

module.exports = {
  listCertifications,
  getCertification,
  createCertification,
  updateCertification,
  deleteCertification,
};