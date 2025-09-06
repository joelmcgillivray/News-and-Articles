const express = require('express');
// Importing users class - interact with users table in db
const Users = require('../models/users');
// creating instance of user class - call methods that interact with users table
const usersModel = new Users();
var router = express.Router()

// Displays the login page
router.get("/", async function(req, res)
{
  req.TPL.login_error = req.session.login_error;
  req.session.login_error = "";

  res.render("login", req.TPL);
});

// Attempts to login a user
// - The action for the form submit on the login page.
// Step 2
router.post("/attemptlogin", async function(req, res)
{
  // Getting the input information from the user thats attempting to log in
  const {username, password} = req.body;

  // Validating they exist 
  usersModel.validateUser(username, password, (err, user) => {
    if (err) {
      req.session.login_error = "An error occured during login!";
      res.redirect("/login");
    } else if (user) {
      // If they do exist then find out their username, and access level
      req.session.username = user.username;
      req.session.level = user.level; 
      // Redirect where required
      if (user.level === 'member') {
        res.redirect('/members');
      } else if (user.level === 'editor') {
        res.redirect('/editors')
      }
    } else {
      // otherwise display error and redirect
      req.session.login_error = "Invalid username and/or password!";
      res.redirect("/login")
    }
  }); 
});

// Logout a user
// - Destroys the session key username that is used to determine if a user
// is logged in, re-directs them to the home page.
router.get("/logout", async function(req, res)
{
  delete(req.session.username);
  res.redirect("/home");
});

module.exports = router;
