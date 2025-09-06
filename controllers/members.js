const express = require('express');
// Importing articles model - interacting with article table in db
const ArticlesModel = require('../models/articles.js');
var router = express.Router();

// Display the members page
router.get("/", function(req, res)
{
  res.render("members", req.TPL);
});

// Create an article if the form has been submitted, changed this from hardcoded value of bob
// to the user who is logged in and put them as the author as required when creating new article
// otherwise every article that was created was bob and the delete user -> delete articles wouldn't work correctly
router.post("/create", async function(req, res)
{
  // Getting the active sessions username to be able to make them an author of an article they created
  const author = req.session.username;

  await ArticlesModel.createArticle(req.body, author);

  req.TPL.message = "Article successfully created!";
  res.render("members", req.TPL);

});

module.exports = router;
