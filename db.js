// db.js
const Database = require("better-sqlite3");

// create database file
const db = new Database("todos.db");

// create table
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL
  )
`,
).run();

module.exports = db;
