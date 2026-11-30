const { query } = require('../config/database');

const ALLOWED_FIELDS = new Set([
  'company_en',
  'company_fr',
  'role_en',
  'role_fr',
  'location_en',
  'location_fr',
  'start_date',
  'end_date',
  'is_current',
  'responsibilities_en',
  'responsibilities_fr',
  'achievements_en',
  'achievements_fr',
  'is_published',
  'sort_order',
]);

const ARRAY_FIELDS = new Set([
  'responsibilities_en',
  'responsibilities_fr',
  'achievements_en',
  'achievements_fr',
]);

const normalizeValue = (key, value) => {
  if (ARRAY_FIELDS.has(key)) {
    if (Array.isArray(value)) {
      return value.map((item) => String(item).trim()).filter(Boolean);
    }
    if (typeof value === 'string') {
      return value
        .split(/[\n,]/)
        .map((item) => item.trim())
        .filter(Boolean);
    }
    return [];
  }
  return value;
};

const getAllExperiences = async ({ includeUnpublished = false } = {}) => {
  const whereClause = includeUnpublished ? '' : 'WHERE is_published = TRUE';
  const result = await query(
    `SELECT *
     FROM experiences
     ${whereClause}
     ORDER BY sort_order ASC, start_date DESC, id DESC`
  );
  return result.rows;
};

const getExperienceById = async (id) => {
  const result = await query(
    `SELECT *
     FROM experiences
     WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
};

const createExperience = async (data = {}) => {
  const entries = Object.entries(data)
    .filter(([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined)
    .map(([key, value]) => [key, normalizeValue(key, value)]);

  const columns = entries.map(([key]) => key);
  const placeholders = entries.map((_, idx) => `$${idx + 1}`);
  const values = entries.map(([, val]) => val);

  const result = await query(
    `INSERT INTO experiences (${columns.join(', ')})
     VALUES (${placeholders.join(', ')})
     RETURNING *`,
    values
  );

  return result.rows[0];
};

const updateExperience = async (id, data = {}) => {
  const entries = Object.entries(data)
    .filter(([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined)
    .map(([key, value]) => [key, normalizeValue(key, value)]);

  if (entries.length === 0) {
    return getExperienceById(id);
  }

  const setClauses = entries.map(([key], idx) => `${key} = $${idx + 1}`);
  setClauses.push('updated_at = NOW()');
  const values = entries.map(([, val]) => val);
  values.push(id);

  const result = await query(
    `UPDATE experiences
     SET ${setClauses.join(', ')}
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return result.rows[0] || null;
};

const deleteExperience = async (id) => {
  const result = await query(
    `DELETE FROM experiences
     WHERE id = $1
     RETURNING id`,
    [id]
  );
  return result.rowCount > 0;
};

module.exports = {
  getAllExperiences,
  getExperienceById,
  createExperience,
  updateExperience,
  deleteExperience,
};