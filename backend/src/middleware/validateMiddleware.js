const ApiError = require('../utils/ApiError');

const requireFields = (fields = []) => (req, res, next) => {
  const body = req.body || {};
  const missing = fields.filter((field) => {
    const val = body[field];
    return val === undefined || val === null || (typeof val === 'string' && val.trim() === '');
  });

  if (missing.length > 0) {
    return next(new ApiError(400, `Missing required fields: ${missing.join(', ')}`));
  }

  return next();
};

const requirePositiveIntParam = (paramName = 'id') => (req, res, next) => {
  const raw = req.params[paramName];
  const parsed = Number(raw);

  if (!Number.isInteger(parsed) || parsed <= 0) {
    return next(new ApiError(400, `Invalid ${paramName} parameter`));
  }

  return next();
};

const requireNonEmptyBody = (req, res, next) => {
  if (!req.body || typeof req.body !== 'object' || Object.keys(req.body).length === 0) {
    return next(new ApiError(400, 'Request body cannot be empty'));
  }
  return next();
};

module.exports = {
  requireFields,
  requirePositiveIntParam,
  requireNonEmptyBody,
};