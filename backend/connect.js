import sqlite3 from "sqlite3";

// Open a database file named budget.db (creates if not exists)
const db = new sqlite3.Database("./budget.db", (err) => {
  if (err) {
    console.error("Error opening database", err.message);
  } else {
    console.log("Connected to SQLite database");
    db.run("PRAGMA foreign_keys = ON");
  }
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS budgets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    max_amount REAL NOT NULL,
    user_id INTEGER,
  FOREIGN KEY(user_id) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    budget_id INTEGER,
    description TEXT NOT NULL,
    amount REAL NOT NULL,
    user_id INTEGER,
    FOREIGN KEY (budget_id) REFERENCES budgets(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    pw_hash TEXT NOT NULL
    )`);
});

export { db };
