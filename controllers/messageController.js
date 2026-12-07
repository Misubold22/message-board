const { getMessageById } = require("../models/message");

module.exports = {
  get: (req, res) => {
    const { messageId } = req.params;

    const message = getMessageById(messageId);
    if (!message) {
      const error = new Error("Message not found");
      error.status = 404;
      return next(error);
    }

    res.render("messageCard", {
      user: message.user,
      text: message.text,
      added: message.added,
    });
  },
};
