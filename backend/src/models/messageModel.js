const { query } = require('../config/database');

const createMessage = async ({ sender_name, sender_email, subject, message, language = 'en' }) => {
  const result = await query(
    `INSERT INTO messages (sender_name, sender_email, subject, message, language)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [sender_name, sender_email, subject, message, language]
  );
  return result.rows[0] || null;
};

const getAllMessages = async ({ unreadOnly } = {}) => {
  const whereClause = unreadOnly === true ? 'WHERE is_read = FALSE' : '';
  const result = await query(
    `SELECT *
     FROM messages
     ${whereClause}
     ORDER BY created_at DESC, id DESC`
  );
  return result.rows;
};

const markMessageRead = async (id, isRead = true) => {
  const result = await query(
    `UPDATE messages
     SET is_read = $2
     WHERE id = $1
     RETURNING *`,
    [id, Boolean(isRead)]
  );
  return result.rows[0] || null;
};

const deleteMessage = async (id) => {
  const result = await query(
    `DELETE FROM messages
     WHERE id = $1
     RETURNING id`,
    [id]
  );
  return result.rows[0] || null;
};

module.exports = {
  createMessage,
  getAllMessages,
  markMessageRead,
  deleteMessage,
};