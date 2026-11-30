const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const skillModel = require('../models/skillModel');

const parseId = (rawId, label = 'ID') => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ApiError(400, `Invalid ${label}`);
  }
  return id;
};

const listSkillsGrouped = asyncHandler(async (req, res) => {
  const includeUnpublished = req.query.includeUnpublished === 'true';
  const categories = await skillModel.getCategoriesWithSkills({ includeUnpublished });

  res.status(200).json({
    success: true,
    data: { categories },
  });
});

const listCategories = asyncHandler(async (req, res) => {
  const includeUnpublished = req.query.includeUnpublished === 'true';
  const categories = await skillModel.getAllCategories({ includeUnpublished });

  res.status(200).json({
    success: true,
    data: { categories },
  });
});

const createCategory = asyncHandler(async (req, res) => {
  const { name_en, name_fr } = req.body;
  if (!name_en || !name_fr) {
    throw new ApiError(400, 'name_en and name_fr are required');
  }

  const category = await skillModel.createCategory(req.body);
  res.status(201).json({
    success: true,
    message: 'Skill category created successfully',
    data: { category },
  });
});

const updateCategory = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id, 'category ID');
  const category = await skillModel.updateCategory(id, req.body);

  if (!category) {
    throw new ApiError(404, 'Skill category not found');
  }

  res.status(200).json({
    success: true,
    message: 'Skill category updated successfully',
    data: { category },
  });
});

const deleteCategory = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id, 'category ID');
  const deleted = await skillModel.deleteCategory(id);

  if (!deleted) {
    throw new ApiError(404, 'Skill category not found');
  }

  res.status(200).json({
    success: true,
    message: 'Skill category deleted successfully',
  });
});

const listSkills = asyncHandler(async (req, res) => {
  const includeUnpublished = req.query.includeUnpublished === 'true';
  const categoryId = req.query.categoryId ? parseId(req.query.categoryId, 'category ID') : null;
  const skills = await skillModel.getAllSkills({ includeUnpublished, categoryId });

  res.status(200).json({
    success: true,
    data: { skills },
  });
});

const createSkill = asyncHandler(async (req, res) => {
  const { category_id, name_en, name_fr } = req.body;
  if (!category_id || !name_en || !name_fr) {
    throw new ApiError(400, 'category_id, name_en, and name_fr are required');
  }

  const skill = await skillModel.createSkill(req.body);
  res.status(201).json({
    success: true,
    message: 'Skill created successfully',
    data: { skill },
  });
});

const updateSkill = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id, 'skill ID');
  const skill = await skillModel.updateSkill(id, req.body);

  if (!skill) {
    throw new ApiError(404, 'Skill not found');
  }

  res.status(200).json({
    success: true,
    message: 'Skill updated successfully',
    data: { skill },
  });
});

const deleteSkill = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id, 'skill ID');
  const deleted = await skillModel.deleteSkill(id);

  if (!deleted) {
    throw new ApiError(404, 'Skill not found');
  }

  res.status(200).json({
    success: true,
    message: 'Skill deleted successfully',
  });
});

module.exports = {
  listSkillsGrouped,
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  listSkills,
  createSkill,
  updateSkill,
  deleteSkill,
};