const express = require('express');
// Importing users class - interact with users table in db
const Users = require('../models/users');
// creating instance of user class - call methods that interact with users table
const usersModel = new Users();
var router = express.Router();

router.get("/", function(req, res) {
  req.TPL.signup_error = req.session.signup_error;
  req.session.signup_error = "";
  req.TPL.signup_success = req.session.signup_success;
  req.session.signup_success = "";
  res.render("signup", req.TPL);
});

// Step 3
// Attemoting to sign up the user 
router.post("/attemptsignup", function(req, res) {
  const { username, password } = req.body;

  // Handles the display to ensure user is creating a non-blank account
  if (username.length > 0 && password.length > 0) {
    usersModel.createUser(username, password, (err) => {
      if (err) {
        req.session.signup_error = "Error creating user account!";
        res.redirect("/signup");
      } else {
        // When a user creates an account, displays the login route to log in
        req.session.signup_success = "User account created! <a href='/login'>Login</a> to access your new account";
        res.redirect("/signup");
      }
    });
  } else {
    req.session.signup_error = "Username/password cannot be blank!";
    res.redirect("/signup");
  }
});

module.exports = router;