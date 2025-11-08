const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/feedback.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY,
    name TEXT,
    password TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS feedbacks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    studentId TEXT,
    type TEXT,
    category TEXT,
    feedback TEXT,
    rating INTEGER,
    sentiment TEXT,
    timestamp TEXT
  )`);
});

module.exports = db;