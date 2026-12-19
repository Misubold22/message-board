const db = require("../db/queries");
const { body, validationResult, matchedData } = require("express-validator");

const lengthErr = "must be between 1 and 10 characters.";
const validateMessage = [
  body("user")
    .trim()
    .isLength({ min: 1, max: 10 })
    .withMessage(`User ${lengthErr}`),

  body("message")
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage(`Message ${lengthErr}`),
];

function getForm(req, res) {
  res.render("form");
}

async function postForm(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("form", {
      title: "Create user",
      errors: errors.array(),
    });
  }

  const { user, message } = matchedData(req);

  await db.addMessage(user, message);

  res.redirect("/");
}

module.exports = {
  getForm,
  postForm,
  validateMessage,
};
