const express = require('express');
// Importing articles model - interacting with article table in db
const ArticlesModel = require('../models/articles.js')
var router = express.Router()

// display all the articles
router.get("/", async function(req, res)
{
  const results = await ArticlesModel.getAllArticles();
  req.TPL.articles = results;
  res.render("articles", req.TPL);

});

module.exports = router;
