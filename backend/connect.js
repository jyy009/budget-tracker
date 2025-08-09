import sqlite3 from "sqlite3";

// Open a database file named budget.db (creates if not exists)
const db = new sqlite3.Database("./budget.db", (err) => {
  if (err) {
    console.error("Error opening database", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS budgets (
    id INTEGER PRIMARY KEY ,
    name TEXT NOT NULL,
    max_amount REAL NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY,
    budget_id INTEGER,
    description TEXT NOT NULL,
    amount REAL NOT NULL,
    FOREIGN KEY (budget_id) REFERENCES budgets(id)
  )`);
});

export { db };
