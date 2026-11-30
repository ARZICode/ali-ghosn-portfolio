const { query } = require('../config/database');

const CATEGORY_FIELDS = new Set(['name_en', 'name_fr', 'sort_order', 'is_published']);
const SKILL_FIELDS = new Set(['category_id', 'name_en', 'name_fr', 'sort_order', 'is_published']);

const getAllCategories = async ({ includeUnpublished = false } = {}) => {
  const whereClause = includeUnpublished ? '' : 'WHERE is_published = TRUE';
  const result = await query(
    `SELECT *
     FROM skill_categories
     ${whereClause}
     ORDER BY sort_order ASC, id ASC`
  );
  return result.rows;
};

const createCategory = async (data = {}) => {
  const entries = Object.entries(data).filter(
    ([key, value]) => CATEGORY_FIELDS.has(key) && value !== undefined
  );

  const columns = entries.map(([key]) => key);
  const placeholders = entries.map((_, idx) => `$${idx + 1}`);
  const values = entries.map(([, val]) => val);

  const result = await query(
    `INSERT INTO skill_categories (${columns.join(', ')})
     VALUES (${placeholders.join(', ')})
     RETURNING *`,
    values
  );

  return result.rows[0];
};

const updateCategory = async (id, data = {}) => {
  const entries = Object.entries(data).filter(
    ([key, value]) => CATEGORY_FIELDS.has(key) && value !== undefined
  );

  if (entries.length === 0) {
    const existing = await query(`SELECT * FROM skill_categories WHERE id = $1`, [id]);
    return existing.rows[0] || null;
  }

  const setClauses = entries.map(([key], idx) => `${key} = $${idx + 1}`);
  setClauses.push('updated_at = NOW()');
  const values = entries.map(([, val]) => val);
  values.push(id);

  const result = await query(
    `UPDATE skill_categories
     SET ${setClauses.join(', ')}
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return result.rows[0] || null;
};

const deleteCategory = async (id) => {
  const result = await query(
    `DELETE FROM skill_categories
     WHERE id = $1
     RETURNING id`,
    [id]
  );
  return result.rowCount > 0;
};

const getAllSkills = async ({ includeUnpublished = false, categoryId = null } = {}) => {
  const conditions = [];
  const values = [];

  if (!includeUnpublished) {
    conditions.push('is_published = TRUE');
  }
  if (categoryId) {
    values.push(categoryId);
    conditions.push(`category_id = $${values.length}`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const result = await query(
    `SELECT *
     FROM skills
     ${whereClause}
     ORDER BY sort_order ASC, id ASC`,
    values
  );
  return result.rows;
};

const createSkill = async (data = {}) => {
  const entries = Object.entries(data).filter(
    ([key, value]) => SKILL_FIELDS.has(key) && value !== undefined
  );

  const columns = entries.map(([key]) => key);
  const placeholders = entries.map((_, idx) => `$${idx + 1}`);
  const values = entries.map(([, val]) => val);

  const result = await query(
    `INSERT INTO skills (${columns.join(', ')})
     VALUES (${placeholders.join(', ')})
     RETURNING *`,
    values
  );

  return result.rows[0];
};

const updateSkill = async (id, data = {}) => {
  const entries = Object.entries(data).filter(
    ([key, value]) => SKILL_FIELDS.has(key) && value !== undefined
  );

  if (entries.length === 0) {
    const existing = await query(`SELECT * FROM skills WHERE id = $1`, [id]);
    return existing.rows[0] || null;
  }

  const setClauses = entries.map(([key], idx) => `${key} = $${idx + 1}`);
  setClauses.push('updated_at = NOW()');
  const values = entries.map(([, val]) => val);
  values.push(id);

  const result = await query(
    `UPDATE skills
     SET ${setClauses.join(', ')}
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return result.rows[0] || null;
};

const deleteSkill = async (id) => {
  const result = await query(
    `DELETE FROM skills
     WHERE id = $1
     RETURNING id`,
    [id]
  );
  return result.rowCount > 0;
};

const getCategoriesWithSkills = async ({ includeUnpublished = false } = {}) => {
  const categories = await getAllCategories({ includeUnpublished });
  const skills = await getAllSkills({ includeUnpublished });

  const skillsByCategory = new Map();
  for (const skill of skills) {
    if (!skillsByCategory.has(skill.category_id)) {
      skillsByCategory.set(skill.category_id, []);
    }
    skillsByCategory.get(skill.category_id).push(skill);
  }

  return categories.map((category) => ({
    ...category,
    skills: skillsByCategory.get(category.id) || [],
  }));
};

module.exports = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getAllSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  getCategoriesWithSkills,
};