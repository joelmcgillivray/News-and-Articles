const express = require('express');
// Importing users class - interact with users table in db
const Users = require('../models/users');
// Importing articles model - interacting with article table in db
const ArticlesModel = require('../models/articles');
// creating instance of user class - call methods that interact with users table
const usersModel = new Users();
var router = express.Router()

/**
 * Middleware to control for step 4 
 * @param {request object} req 
 * @param {response object} res 
 * @param {next middleware function} next 
 */
function editorAccessControl(req, res, next) {
  if (req.session.username && req.session.level === 'editor') {
    next(); 
  } else {
    res.redirect('/home');
  }
}

// Step 5
// Display the editors page
router.get("/", editorAccessControl, async function(req, res) {
  // If the users an editor this should start to get all users and all the articles to be able to display on the articles.mustache page
  usersModel.getAllUsers((err, users) => {
    // If there was an issue with getting users
    if (err) {
      console.error("Error fetching users:", err);
      return res.status(500).send("Error fetching users");
    }

    ArticlesModel.getAllArticles().then(articles => {
      req.TPL.users = users;
      req.TPL.articles = articles;
      res.render("editors", req.TPL);
    }).catch(err => {
      // If there was an error with getting articles
      console.error("Error fetching articles:", err);
      res.status(500).send("Error fetching articles");
    });
  });
});

// Delete article by the rowid then taking back to editors page
router.get("/deletearticle/:rowid", editorAccessControl, async function(req, res) {
  await ArticlesModel.deleteArticle(req.params.rowid);
  res.redirect("/editors");
});

// Delete user then send back to editors page
router.get("/deleteuser/:username", editorAccessControl, async function(req, res) {
  usersModel.deleteUser(req.params.username, (err) => {
    // If there was an issue in this process
    if (err) {
      console.error("Error deleting user and articles:", err);
    } else {
      res.redirect("/editors");
    }
  });
});

module.exports = router;
