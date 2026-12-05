const { getMessages } = require("../models/message");

module.exports = {
  get: (req, res) => {
    res.render("index", {
      title: "Mini Messageboard",
      messages: getMessages(),
    });
  },
};
