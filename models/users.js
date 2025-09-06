const sqlite3 = require('sqlite3').verbose();

// Creating a class of user to properly be able to CRUD the existing and new users.
class Users {
  constructor() {
    this.db = new sqlite3.Database('database.db');
  }

  /**
   * Validating the user
   * @param {the username of the account logging in} username 
   * @param {the password of the account logging in} password 
   * @param {to ensure the operation is complete or if error occurs} callback 
   */
  validateUser(username, password, callback) {
    const query = 'SELECT * FROM Users WHERE username = ? AND password = ?';
    this.db.get(query, [username, password], function(err, row) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, row);
      }
    });
  }

  /**
   * Getting all the users to be able to display them when called
   * @param {to ensure the operation is complete or if error occurs} callback 
   */
  getAllUsers(callback) {
    this.db.all("SELECT * FROM Users", [], (err, rows) => {
      callback(err, rows);
    });
  }

  /**
   * Creating a new user
   * @param {the username of the user being created} username 
   * @param {the password of the user being created} password 
   * @param {to ensure the operation is complete or if error occurs} callback 
   */
  createUser(username, password, callback) {
    const insertQuery = 'INSERT INTO Users (username, password, level) VALUES (?, ?, "member")';
    this.db.run(insertQuery, [username, password], function(err) {
      callback(err);
    });
  }

  /**
   * This method will delete the user and all of the articles associated to that user
   * @param {the username of the account to be deleted} username 
   * @param {to ensure the operation is complete or if error occurs} callback 
   */
  deleteUser(username, callback) {
    // Needs to happen step by step, ensuring one happens before the other
    this.db.serialize(() => {
        // Delete all the articles first
      this.db.run("DELETE FROM Articles WHERE username = ?", [username], function(err) {
        if (err) {
          callback(err);
          return;
        }
        // Then delete the user
        this.db.run("DELETE FROM Users WHERE username = ?", [username], function(err) {
          callback(err);
        });
      }.bind(this));
    });
  }
}

module.exports = Users;