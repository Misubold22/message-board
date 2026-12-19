const db = require("../db/queries");

async function usersListGet(req, res) {
  const usernames = await db.getAllMessages();
  console.log("Usernames: ", usernames);

  res.render("index", {
    title: "User list",
    messages: usernames,
  });
}

module.exports = {
  usersListGet,
};
