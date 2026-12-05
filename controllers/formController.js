const { getMessages } = require("../models/message");

const messages = getMessages();

module.exports = {
  get: (req, res) => {
    res.render("form");
  },
  post: (req, res) => {
    const { message, user } = req.body;
    messages.push({
      text: message,
      user,
      added: new Date(),
      id: messages.length + 1,
    });
    res.redirect("/");
  },
};
