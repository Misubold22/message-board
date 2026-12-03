const { Router } = require("express");

const formRouter = Router();

formRouter.get("/", (req, res) => {
  res.render("form");
});

formRouter.post("/", function (req, res) {
  const data = req.body;
  console.log("Name:", data.name, "Message:", data.message);
  res.redirect("/");
});

module.exports = formRouter;
