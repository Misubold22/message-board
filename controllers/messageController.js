const { getMessageById } = require("../models/message");

module.exports = {
  get: (req, res) => {
    const { messageId } = req.params;

    const message = getMessageById(messageId);

    res.render("messageCard", {
      user: message.user,
      text: message.text,
      added: message.added,
    });
  },
};
