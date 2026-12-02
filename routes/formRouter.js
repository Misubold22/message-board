const { Router } = require("express");

const formRouter = Router();

indexRouter.get("/new", (req, res) => {
  res.render("form");
});

module.exports = formRouter;
