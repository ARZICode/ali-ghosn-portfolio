const { query } = require('../config/database');

const ALLOWED_FIELDS = new Set([
  'title_en',
  'title_fr',
  'issuer_en',
  'issuer_fr',
  'issue_date',
  'credential_id',
  'credential_url',
  'description_en',
  'description_fr',
  'is_published',
  'sort_order',
]);

const getAllCertifications = async ({ includeUnpublished = false } = {}) => {
  const whereClause = includeUnpublished ? '' : 'WHERE is_published = TRUE';
  const result = await query(
    `SELECT *
     FROM certifications
     ${whereClause}
     ORDER BY sort_order ASC, issue_date DESC NULLS LAST, id DESC`
  );
  return result.rows;
};

const getCertificationById = async (id) => {
  const result = await query(
    `SELECT *
     FROM certifications
     WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
};

const createCertification = async (data = {}) => {
  const entries = Object.entries(data).filter(
    ([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined
  );

  const columns = entries.map(([key]) => key);
  const placeholders = entries.map((_, idx) => `$${idx + 1}`);
  const values = entries.map(([, val]) => val);

  const result = await query(
    `INSERT INTO certifications (${columns.join(', ')})
     VALUES (${placeholders.join(', ')})
     RETURNING *`,
    values
  );

  return result.rows[0];
};

const updateCertification = async (id, data = {}) => {
  const entries = Object.entries(data).filter(
    ([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined
  );

  if (entries.length === 0) {
    return getCertificationById(id);
  }

  const setClauses = entries.map(([key], idx) => `${key} = $${idx + 1}`);
  setClauses.push('updated_at = NOW()');
  const values = entries.map(([, val]) => val);
  values.push(id);

  const result = await query(
    `UPDATE certifications
     SET ${setClauses.join(', ')}
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return result.rows[0] || null;
};

const deleteCertification = async (id) => {
  const result = await query(
    `DELETE FROM certifications
     WHERE id = $1
     RETURNING id`,
    [id]
  );
  return result.rowCount > 0;
};

module.exports = {
  getAllCertifications,
  getCertificationById,
  createCertification,
  updateCertification,
  deleteCertification,
};