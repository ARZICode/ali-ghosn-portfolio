const { query } = require('../config/database');

const ALLOWED_FIELDS = new Set([
  'full_name',
  'title_en',
  'title_fr',
  'summary_en',
  'summary_fr',
  'expertise_en',
  'expertise_fr',
  'email',
  'phone',
  'location_en',
  'location_fr',
  'linkedin_url',
  'profile_image_url',
  'profile_image_path',
  'cv_url',
  'cv_path',
]);

const INITIAL_DEFAULTS = {
  full_name: 'Ali Ghosn',
  title_en: 'Analytical Chemist',
  title_fr: 'Chimiste Analytique',
  summary_en: '',
  summary_fr: '',
  email: 'ghosnali65@gmail.com',
  phone: '',
  location_en: '',
  location_fr: '',
  linkedin_url: '',
};

const normalizeRow = (row) => {
  if (!row) return null;
  return {
    ...row,
    full_name: row.full_name ?? '',
    title_en: row.title_en ?? '',
    title_fr: row.title_fr ?? '',
    summary_en: row.summary_en ?? '',
    summary_fr: row.summary_fr ?? '',
    email: row.email ?? '',
    phone: row.phone ?? '',
    location_en: row.location_en ?? '',
    location_fr: row.location_fr ?? '',
    linkedin_url: row.linkedin_url ?? '',
    profile_image_url: row.profile_image_url ?? '',
    cv_url: row.cv_url ?? '',
  };
};

const getProfile = async () => {
  const result = await query(
    `SELECT *
     FROM profile
     ORDER BY id ASC
     LIMIT 1`
  );
  return normalizeRow(result.rows[0] || null);
};

const updateProfile = async (updates = {}) => {
  const entries = Object.entries(updates).filter(
    ([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined
  );

  if (entries.length === 0) {
    return null;
  }

  const existing = await getProfile();

  if (!existing) {
    const merged = { ...INITIAL_DEFAULTS, ...Object.fromEntries(entries) };
    const insertEntries = Object.entries(merged).filter(
      ([key, value]) => ALLOWED_FIELDS.has(key) && value !== undefined
    );
    const columns = insertEntries.map(([key]) => key);
    const placeholders = insertEntries.map((_, idx) => `$${idx + 1}`);
    const values = insertEntries.map(([, val]) => val);

    const insertResult = await query(
      `INSERT INTO profile (${columns.join(', ')})
       VALUES (${placeholders.join(', ')})
       RETURNING *`,
      values
    );
    return normalizeRow(insertResult.rows[0] || null);
  }

  const setClauses = entries.map(([key], idx) => `${key} = $${idx + 1}`);
  setClauses.push('updated_at = NOW()');
  const values = entries.map(([, val]) => val);
  values.push(existing.id);

  const updateResult = await query(
    `UPDATE profile
     SET ${setClauses.join(', ')}
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return normalizeRow(updateResult.rows[0] || null);
};

module.exports = {
  getProfile,
  updateProfile,
};