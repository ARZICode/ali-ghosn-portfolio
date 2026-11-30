const { query } = require('../config/database');
const { verifyToken } = require('../utils/jwt');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const requireAuth = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization || '';

  if (!authHeader.startsWith('Bearer ')) {
    throw ApiError.unauthorized('Authentication token is missing');
  }

  const token = authHeader.slice(7).trim();

  if (!token) {
    throw ApiError.unauthorized('Authentication token is empty');
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch (err) {
    throw ApiError.unauthorized('Invalid or expired authentication token');
  }

  const userId = payload.userId || payload.id;
  if (!userId) {
    throw ApiError.unauthorized('Malformed token payload');
  }

  const result = await query(
    'SELECT id, name, email, role, is_active FROM users WHERE id = $1 LIMIT 1',
    [userId]
  );

  const user = result.rows[0];
  if (!user || !user.is_active) {
    throw ApiError.unauthorized('Account is inactive or no longer exists');
  }

  req.user = user;
  next();
});

const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return next(ApiError.forbidden('Admin access required'));
  }
  return next();
};

module.exports = {
  requireAuth,
  requireAdmin,
};