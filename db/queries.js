const pool = require("./pool");

async function getAllMessages() {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows;
}

async function addMessage(username, text) {
  await pool.query(
    "INSERT INTO messages (username,text,time_added)  VALUES ($1,$2,$3)",
    [username, text, new Date()],
  );
}

async function getMessageById(messageId) {
  const { rows } = await pool.query("SELECT * FROM messages WHERE id = $1", [
    messageId,
  ]);
  return rows[0];
}

module.exports = {
  getAllMessages,
  getMessageById,
  addMessage,
};
