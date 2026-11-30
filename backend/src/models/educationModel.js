const { query } = require('../config/database');

const ALLOWED_FIELDS = new Set([
  'institution_en',
  'institution_fr',
  'degree_en',
  'degree_fr',
  'field_en',
  'field_fr',
  'start_year',
  'end_year',
  'description_en',
  'description_fr',
  'is_published',
  'sort_order',
]);

const getAllEducation = async ({ includeUnpublished = false } = {}) => {
  const whereClause = includeUnpublished ? '' : 'WHERE is_published = TRUE';
  const result = await query(
    `SELECT *
     FROM education
     ${whereClause}
     ORDER BY sort_order ASC, start_year DESC, id DESC`
  );
  return result.rows;
};

const getEducationById = async (id) => {
  const result = await query(
    `SELECT *
     FROM education
     WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
};

const createEducation = async (data = {}) => {
  const entries = Object.entries(data).filter(
    ([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined
  );

  const columns = entries.map(([key]) => key);
  const placeholders = entries.map((_, idx) => `$${idx + 1}`);
  const values = entries.map(([, val]) => val);

  const result = await query(
    `INSERT INTO education (${columns.join(', ')})
     VALUES (${placeholders.join(', ')})
     RETURNING *`,
    values
  );

  return result.rows[0];
};

const updateEducation = async (id, data = {}) => {
  const entries = Object.entries(data).filter(
    ([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined
  );

  if (entries.length === 0) {
    return getEducationById(id);
  }

  const setClauses = entries.map(([key], idx) => `${key} = $${idx + 1}`);
  setClauses.push('updated_at = NOW()');
  const values = entries.map(([, val]) => val);
  values.push(id);

  const result = await query(
    `UPDATE education
     SET ${setClauses.join(', ')}
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return result.rows[0] || null;
};

const deleteEducation = async (id) => {
  const result = await query(
    `DELETE FROM education
     WHERE id = $1
     RETURNING id`,
    [id]
  );
  return result.rowCount > 0;
};

module.exports = {
  getAllEducation,
  getEducationById,
  createEducation,
  updateEducation,
  deleteEducation,
};