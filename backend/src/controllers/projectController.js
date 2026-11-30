const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const {
  getAllProjects,
  getProjectByIdOrSlug,
  createProject,
  updateProject,
  deleteProject,
} = require('../models/projectModel');

const toSlug = (value) =>
  String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const parseNumericId = (rawId) => {
  if (!/^\d+$/.test(String(rawId || '').trim())) {
    throw ApiError.badRequest('Invalid project ID');
  }
  return Number(rawId);
};

const listProjects = asyncHandler(async (req, res) => {
  const { category, featured } = req.query || {};
  const featuredOnly = featured === 'true' || featured === '1';

  const projects = await getAllProjects({ category, featuredOnly });

  res.status(200).json({
    success: true,
    data: {
      projects,
    },
  });
});

const getProject = asyncHandler(async (req, res) => {
  const { identifier } = req.params;
  const project = await getProjectByIdOrSlug(identifier);

  if (!project) {
    throw ApiError.notFound('Project or publication not found');
  }

  res.status(200).json({
    success: true,
    data: {
      project,
    },
  });
});

const addProject = asyncHandler(async (req, res) => {
  const payload = { ...(req.body || {}) };

  const hasTitle =
    (typeof payload.title_en === 'string' && payload.title_en.trim() !== '') ||
    (typeof payload.title_fr === 'string' && payload.title_fr.trim() !== '');

  if (!hasTitle) {
    throw ApiError.badRequest('At least one project title (title_en or title_fr) is required');
  }

  const baseForSlug = payload.slug || payload.title_en || payload.title_fr;
  const generatedSlug = toSlug(baseForSlug);

  if (!generatedSlug) {
    throw ApiError.badRequest('Could not generate a valid slug');
  }

  payload.slug = generatedSlug;

  const created = await createProject(payload);
  if (!created) {
    throw ApiError.badRequest('No valid project fields provided');
  }

  res.status(201).json({
    success: true,
    message: 'Project or publication created successfully',
    data: {
      project: created,
    },
  });
});

const editProject = asyncHandler(async (req, res) => {
  const id = parseNumericId(req.params.id);
  const payload = { ...(req.body || {}) };

  if (payload.slug !== undefined) {
    const normalizedSlug = toSlug(payload.slug);
    if (!normalizedSlug) {
      throw ApiError.badRequest('Invalid slug value');
    }
    payload.slug = normalizedSlug;
  }

  const existing = await getProjectByIdOrSlug(String(id));
  if (!existing) {
    throw ApiError.notFound('Project or publication not found');
  }

  const updated = await updateProject(id, payload);
  if (!updated) {
    throw ApiError.badRequest('No valid project fields provided for update');
  }

  res.status(200).json({
    success: true,
    message: 'Project or publication updated successfully',
    data: {
      project: updated,
    },
  });
});

const removeProject = asyncHandler(async (req, res) => {
  const id = parseNumericId(req.params.id);
  const deleted = await deleteProject(id);

  if (!deleted) {
    throw ApiError.notFound('Project or publication not found');
  }

  res.status(200).json({
    success: true,
    message: 'Project or publication deleted successfully',
    data: {
      id: deleted.id,
    },
  });
});

module.exports = {
  listProjects,
  getProject,
  addProject,
  editProject,
  removeProject,
};