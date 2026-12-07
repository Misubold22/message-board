const express = require("express");
const app = express();
const indexRouter = require("./routes/indexRouter");
const formRouter = require("./routes/formRouter");
const messageRouter = require("./routes/messageRouter");
const formatDate = require("./helpers/formatDate");
const capitalizeFirstLetter = require("./helpers/capitalizeFirstLetter");
const getAcronym = require("./helpers/getAcronym");
app.locals.formatDate = formatDate;
app.locals.capitalizeFirstLetter = capitalizeFirstLetter;
app.locals.getAcronym = getAcronym;
app.use(express.urlencoded({ extended: true }));

const path = require("node:path");
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
const assetsPath = path.join(__dirname, "public");

app.use(express.static(assetsPath));
app.use("/", indexRouter);
app.use("/new", formRouter);
app.use("/message", messageRouter);

const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Listening on port ${PORT}!`);
});
