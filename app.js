const express = require('express');
const fs = require('fs');
const app = express();
const session = require('express-session');
const mustacheExpress = require('mustache-express');

// Include the mustache engine to help us render our pages
app.engine("mustache", mustacheExpress());
app.set('view engine', 'mustache');
app.set('views', __dirname + '/views');

// We use the .urlencoded middleware to process form data in the request body,
// which is something that occurs when we have a POST request.
app.use(express.urlencoded({extended: false}));

// Use the session middleware
app.use(session({secret: 'keyboard cat'
                ,resave: false
                ,saveUninitialized:false}))


// Middleware to log details
const logMiddleware = (req, res, next) => {
        const currentDate = new Date();
        const path = req.path;
        const ip = req.ip;
        const queryParams = JSON.stringify(req.query);
        const requestBody = JSON.stringify(req.body);

        // formatting log string
        const logString = `${currentDate}, ${path}, ${ip}, ${queryParams}, ${requestBody}\n`;

        // Adding to log.txt file
        fs.appendFile('log.txt', logString, (err) => {
        if (err) {
        console.error('Error writing to log file:', err);
        }
        });

        next();
};

// Use the logging middleware
app.use(logMiddleware);

// Create a middleware to populate an initial template array
app.use(function(req,res,next) {

  // reset the template obect to a blank object on each request
  req.TPL = {};

  // decide whether to display the login or logout button in the navbar
  req.TPL.displaylogin = !req.session.username;
  req.TPL.displaylogout = req.session.username;

  next();
});

// Create middlewares for setting up navigational highlighting
app.use("/home",
        function(req,res,next) { req.TPL.homenav = true; next(); });
app.use("/articles",
        function(req,res,next) { req.TPL.articlesnav = true; next(); });
app.use("/members",
        function(req,res,next) { req.TPL.membersnav = true; next(); });
app.use("/editors",
        function(req,res,next) { req.TPL.editorsnav = true; next(); });
app.use("/login",
        function(req,res,next) { req.TPL.loginnav = true; next(); });

// protect access to the members page, re-direct user to home page if nobody
// is logged in...
app.use("/members", function(req,res,next) {

  if (req.session.username) next();
  else res.redirect("/home");

});


app.use("/home", require("./controllers/home"));
app.use("/articles", require("./controllers/articles"));
app.use("/members", require("./controllers/members"));
app.use("/editors", require("./controllers/editors"));
app.use("/login", require("./controllers/login"));
app.use('/signup', require("./controllers/signup"));

// - We route / to redirect to /home by default
app.get("/", function(req, res) {
  res.redirect("/home");
});


app.get(/^(.+)$/, function(req, res, next) {
        const filePath = __dirname + req.params[0];
        if (fs.existsSync(filePath)) {
          res.sendFile(filePath);
        } else {
          next(); // Pass the control to the next middleware/route handler
        }
      });

// Start the server
var server = app.listen(3000, function() {console.log("Server listening...");})
