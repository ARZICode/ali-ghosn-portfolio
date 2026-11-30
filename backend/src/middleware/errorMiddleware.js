const env = require('../config/env');
const ApiError = require('../utils/ApiError');

const notFoundHandler = (req, res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};

const mapPgError = (err) => {
  if (!err || !err.code) return null;

  switch (err.code) {
    case '22P02':
      return ApiError.badRequest('Invalid input syntax');
    case '23505':
      return ApiError.conflict('Duplicate record already exists');
    case '23503':
      return ApiError.badRequest('Referenced record does not exist');
    case '23502':
      return ApiError.badRequest('Required field is missing');
    default:
      return null;
  }
};

const errorMiddleware = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    const mappedPgError = mapPgError(err);
    if (mappedPgError) {
      error = mappedPgError;
    } else {
      const statusCode = Number(err.statusCode) || 500;
      const message =
        statusCode === 500 && env.nodeEnv === 'production'
          ? 'Internal server error'
          : err.message || 'Internal server error';
      error = new ApiError(statusCode, message, err.details || null);
    }
  }

  if (env.nodeEnv !== 'production' || error.statusCode >= 500) {
    console.error('[Error]', {
      statusCode: error.statusCode,
      message: error.message,
      originalMessage: err.message,
      stack: err.stack,
    });
  }

  const payload = {
    success: false,
    message: error.message,
  };

  if (error.details) {
    payload.details = error.details;
  }

  return res.status(error.statusCode).json(payload);
};

module.exports = {
  notFoundHandler,
  errorMiddleware,
};