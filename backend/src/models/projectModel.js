const { query } = require('../config/database');

const ALLOWED_FIELDS = new Set([
  'title_en',
  'title_fr',
  'slug',
  'summary_en',
  'summary_fr',
  'description_en',
  'description_fr',
  'methods_tools',
  'external_url',
  'image_url',
  'image_path',
  'is_published',
  'sort_order',
]);

const getAllProjects = async ({ publishedOnly } = {}) => {
  const conditions = [];
  const params = [];

  if (publishedOnly === true) {
    conditions.push('is_published = TRUE');
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const result = await query(
    `SELECT *
     FROM projects
     ${whereClause}
     ORDER BY sort_order ASC, created_at DESC, id DESC`,
    params
  );

  return result.rows;
};

const getProjectByIdOrSlug = async (identifier) => {
  const isNumericId = /^\d+$/.test(String(identifier || '').trim());

  if (isNumericId) {
    const result = await query(
      `SELECT *
       FROM projects
       WHERE id = $1
       LIMIT 1`,
      [Number(identifier)]
    );
    return result.rows[0] || null;
  }

  const normalizedSlug = String(identifier || '').trim().toLowerCase();
  const result = await query(
    `SELECT *
     FROM projects
     WHERE LOWER(slug) = $1
     LIMIT 1`,
    [normalizedSlug]
  );
  return result.rows[0] || null;
};

const createProject = async (data = {}) => {
  const entries = Object.entries(data).filter(
    ([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined
  );

  if (entries.length === 0) {
    return null;
  }

  const columns = entries.map(([key]) => key);
  const placeholders = entries.map((_, idx) => `$${idx + 1}`);
  const values = entries.map(([, val]) => val);

  const result = await query(
    `INSERT INTO projects (${columns.join(', ')})
     VALUES (${placeholders.join(', ')})
     RETURNING *`,
    values
  );

  return result.rows[0] || null;
};

const updateProject = async (id, data = {}) => {
  const entries = Object.entries(data).filter(
    ([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined
  );

  if (entries.length === 0) {
    return null;
  }

  const setClauses = entries.map(([key], idx) => `${key} = $${idx + 1}`);
  setClauses.push('updated_at = NOW()');

  const values = entries.map(([, val]) => val);
  values.push(id);

  const result = await query(
    `UPDATE projects
     SET ${setClauses.join(', ')}
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return result.rows[0] || null;
};

const deleteProject = async (id) => {
  const result = await query(
    `DELETE FROM projects
     WHERE id = $1
     RETURNING id`,
    [id]
  );
  return result.rows[0] || null;
};

module.exports = {
  getAllProjects,
  getProjectByIdOrSlug,
  createProject,
  updateProject,
  deleteProject,
};