var sqlite3 = require("sqlite3").verbose();
const sqlite = require("sqlite");

async function startup()
{
  db = await sqlite.open({
    filename: 'database.db',
    driver: sqlite3.Database
  });
}

startup();

/**
 * Return all of the articles including row id for deletion of articles when called
 * @returns returns all the articles including row id
 */
async function getAllArticles()
{
  const results = db.all("SELECT rowid, * FROM Articles");
  return results;
}

/**
 * Creating a new article
 * @param {the arcticle that is being created} article 
 * @param {the username of the user that created the article} username 
 */
async function createArticle(article,username)
{ 
  await db.run("INSERT INTO Articles VALUES (?,?,?)", [article.title, username, article.content]);
}

/**
 * Deleting an article from the db based on rowid
 * @param {the row id of the article that is about to be deleted} articleId 
 */
async function deleteArticle(articleId) {
  await db.run("DELETE FROM Articles WHERE rowid = ?", [articleId]);
}

module.exports = {getAllArticles, createArticle, deleteArticle};
