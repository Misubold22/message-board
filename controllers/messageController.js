const db = require("../db/queries");

async function userMessageGet(req, res) {
  const { messageId } = req.params;
  const message = await db.getMessageById(messageId);

  if (!message) {
    const error = new Error("Message not found");
    error.status = 404;
    return next(error);
  }
  res.render("messageCard", {
    user: message.username,
    text: message.text,
    added: message.time_added,
  });
}

module.exports = {
  userMessageGet,
};
