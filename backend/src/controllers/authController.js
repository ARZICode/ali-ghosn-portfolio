const bcrypt = require('bcryptjs');
const { signToken } = require('../utils/jwt');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const {
  findUserByEmailForAuth,
  findUserById,
  updateLastLogin,
} = require('../models/userModel');

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || typeof email !== 'string' || !password || typeof password !== 'string') {
    throw ApiError.badRequest('Email and password are required');
  }

  const user = await findUserByEmailForAuth(email);

  if (!user || !user.password_hash) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  if (!user.is_active) {
    throw ApiError.unauthorized('Account is inactive');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);
  if (!isPasswordValid) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const updatedUser = await updateLastLogin(user.id);
  const safeUser = updatedUser || {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    is_active: user.is_active,
  };

  const token = signToken({
    userId: safeUser.id,
    role: safeUser.role,
  });

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      token,
      user: safeUser,
    },
  });
});

const getMe = asyncHandler(async (req, res) => {
  const userId = req.user?.id;
  if (!userId) {
    throw ApiError.unauthorized('Authentication required');
  }

  const user = await findUserById(userId);
  if (!user || !user.is_active) {
    throw ApiError.unauthorized('Account is inactive or not found');
  }

  res.status(200).json({
    success: true,
    data: {
      user,
    },
  });
});

module.exports = {
  login,
  getMe,
};