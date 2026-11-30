const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const educationModel = require('../models/educationModel');

const parseId = (rawId) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ApiError(400, 'Invalid education ID');
  }
  return id;
};

const listEducation = asyncHandler(async (req, res) => {
  const includeUnpublished = req.query.includeUnpublished === 'true';
  const items = await educationModel.getAllEducation({ includeUnpublished });

  res.status(200).json({
    success: true,
    data: { education: items },
  });
});

const getEducation = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const item = await educationModel.getEducationById(id);

  if (!item) {
    throw new ApiError(404, 'Education record not found');
  }

  res.status(200).json({
    success: true,
    data: { education: item },
  });
});

const createEducation = asyncHandler(async (req, res) => {
  const {
    institution_en,
    institution_fr,
    degree_en,
    degree_fr,
    field_en,
    field_fr,
    start_year,
  } = req.body;

  if (
    !institution_en ||
    !institution_fr ||
    !degree_en ||
    !degree_fr ||
    !field_en ||
    !field_fr ||
    start_year === undefined
  ) {
    throw new ApiError(
      400,
      'institution_en, institution_fr, degree_en, degree_fr, field_en, field_fr, and start_year are required'
    );
  }

  const item = await educationModel.createEducation(req.body);

  res.status(201).json({
    success: true,
    message: 'Education record created successfully',
    data: { education: item },
  });
});

const updateEducation = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const item = await educationModel.updateEducation(id, req.body);

  if (!item) {
    throw new ApiError(404, 'Education record not found');
  }

  res.status(200).json({
    success: true,
    message: 'Education record updated successfully',
    data: { education: item },
  });
});

const deleteEducation = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const deleted = await educationModel.deleteEducation(id);

  if (!deleted) {
    throw new ApiError(404, 'Education record not found');
  }

  res.status(200).json({
    success: true,
    message: 'Education record deleted successfully',
  });
});

module.exports = {
  listEducation,
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation,
};