const { query } = require('../config/database');

const findUserByEmailForAuth = async (email) => {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const result = await query(
    `SELECT id, name, email, password_hash, role, is_active, created_at, updated_at
     FROM users
     WHERE LOWER(email) = $1
     LIMIT 1`,
    [normalizedEmail]
  );
  return result.rows[0] || null;
};

const findUserById = async (id) => {
  const result = await query(
    `SELECT id, name, email, role, is_active, created_at, updated_at
     FROM users
     WHERE id = $1
     LIMIT 1`,
    [id]
  );
  return result.rows[0] || null;
};

const updateLastLogin = async (id) => {
  const result = await query(
    `UPDATE users
     SET updated_at = NOW()
     WHERE id = $1
     RETURNING id, name, email, role, is_active, created_at, updated_at`,
    [id]
  );
  return result.rows[0] || null;
};

module.exports = {
  findUserByEmailForAuth,
  findUserById,
  updateLastLogin,
};