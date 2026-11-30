const { query } = require('../config/database');

const ALLOWED_FIELDS = new Set([
  'title_en',
  'title_fr',
  'institution_en',
  'institution_fr',
  'year',
  'abstract_en',
  'abstract_fr',
  'keywords_en',
  'keywords_fr',
  'document_url',
  'is_published',
  'sort_order',
]);

const ARRAY_FIELDS = new Set(['keywords_en', 'keywords_fr']);

const normalizeValue = (key, value) => {
  if (ARRAY_FIELDS.has(key)) {
    if (Array.isArray(value)) {
      return value.map((item) => String(item).trim()).filter(Boolean);
    }
    if (typeof value === 'string') {
      return value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
    }
    return [];
  }
  return value;
};

const getAllResearch = async ({ includeUnpublished = false } = {}) => {
  const whereClause = includeUnpublished ? '' : 'WHERE is_published = TRUE';
  const result = await query(
    `SELECT *
     FROM research
     ${whereClause}
     ORDER BY sort_order ASC, year DESC NULLS LAST, id DESC`
  );
  return result.rows;
};

const getResearchById = async (id) => {
  const result = await query(
    `SELECT *
     FROM research
     WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
};

const createResearch = async (data = {}) => {
  const entries = Object.entries(data)
    .filter(([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined)
    .map(([key, value]) => [key, normalizeValue(key, value)]);

  const columns = entries.map(([key]) => key);
  const placeholders = entries.map((_, idx) => `$${idx + 1}`);
  const values = entries.map(([, val]) => val);

  const result = await query(
    `INSERT INTO research (${columns.join(', ')})
     VALUES (${placeholders.join(', ')})
     RETURNING *`,
    values
  );

  return result.rows[0];
};

const updateResearch = async (id, data = {}) => {
  const entries = Object.entries(data)
    .filter(([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined)
    .map(([key, value]) => [key, normalizeValue(key, value)]);

  if (entries.length === 0) {
    return getResearchById(id);
  }

  const setClauses = entries.map(([key], idx) => `${key} = $${idx + 1}`);
  setClauses.push('updated_at = NOW()');
  const values = entries.map(([, val]) => val);
  values.push(id);

  const result = await query(
    `UPDATE research
     SET ${setClauses.join(', ')}
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return result.rows[0] || null;
};

const deleteResearch = async (id) => {
  const result = await query(
    `DELETE FROM research
     WHERE id = $1
     RETURNING id`,
    [id]
  );
  return result.rowCount > 0;
};

module.exports = {
  getAllResearch,
  getResearchById,
  createResearch,
  updateResearch,
  deleteResearch,
};