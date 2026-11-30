const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const researchModel = require('../models/researchModel');

const parseId = (rawId) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ApiError(400, 'Invalid research ID');
  }
  return id;
};

const listResearch = asyncHandler(async (req, res) => {
  const includeUnpublished = req.query.includeUnpublished === 'true';
  const items = await researchModel.getAllResearch({ includeUnpublished });

  res.status(200).json({
    success: true,
    data: { research: items },
  });
});

const getResearch = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const item = await researchModel.getResearchById(id);

  if (!item) {
    throw new ApiError(404, 'Research entry not found');
  }

  res.status(200).json({
    success: true,
    data: { research: item },
  });
});

const createResearch = asyncHandler(async (req, res) => {
  const { title_en, title_fr, abstract_en, abstract_fr } = req.body;

  if (!title_en || !title_fr || !abstract_en || !abstract_fr) {
    throw new ApiError(400, 'title_en, title_fr, abstract_en, and abstract_fr are required');
  }

  const item = await researchModel.createResearch(req.body);

  res.status(201).json({
    success: true,
    message: 'Research entry created successfully',
    data: { research: item },
  });
});

const updateResearch = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const item = await researchModel.updateResearch(id, req.body);

  if (!item) {
    throw new ApiError(404, 'Research entry not found');
  }

  res.status(200).json({
    success: true,
    message: 'Research entry updated successfully',
    data: { research: item },
  });
});

const deleteResearch = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const deleted = await researchModel.deleteResearch(id);

  if (!deleted) {
    throw new ApiError(404, 'Research entry not found');
  }

  res.status(200).json({
    success: true,
    message: 'Research entry deleted successfully',
  });
});

module.exports = {
  listResearch,
  getResearch,
  createResearch,
  updateResearch,
  deleteResearch,
};