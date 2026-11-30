const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const experienceModel = require('../models/experienceModel');

const parseId = (rawId) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ApiError(400, 'Invalid experience ID');
  }
  return id;
};

const listExperiences = asyncHandler(async (req, res) => {
  const includeUnpublished = req.query.includeUnpublished === 'true';
  const items = await experienceModel.getAllExperiences({ includeUnpublished });

  res.status(200).json({
    success: true,
    data: { experiences: items },
  });
});

const getExperience = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const experience = await experienceModel.getExperienceById(id);

  if (!experience) {
    throw new ApiError(404, 'Experience not found');
  }

  res.status(200).json({
    success: true,
    data: { experience },
  });
});

const createExperience = asyncHandler(async (req, res) => {
  const {
    company_en,
    company_fr,
    role_en,
    role_fr,
    start_date,
  } = req.body;

  if (!company_en || !company_fr || !role_en || !role_fr || !start_date) {
    throw new ApiError(
      400,
      'company_en, company_fr, role_en, role_fr, and start_date are required'
    );
  }

  const experience = await experienceModel.createExperience(req.body);

  res.status(201).json({
    success: true,
    message: 'Experience created successfully',
    data: { experience },
  });
});

const updateExperience = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const experience = await experienceModel.updateExperience(id, req.body);

  if (!experience) {
    throw new ApiError(404, 'Experience not found');
  }

  res.status(200).json({
    success: true,
    message: 'Experience updated successfully',
    data: { experience },
  });
});

const deleteExperience = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const deleted = await experienceModel.deleteExperience(id);

  if (!deleted) {
    throw new ApiError(404, 'Experience not found');
  }

  res.status(200).json({
    success: true,
    message: 'Experience deleted successfully',
  });
});

module.exports = {
  listExperiences,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
};