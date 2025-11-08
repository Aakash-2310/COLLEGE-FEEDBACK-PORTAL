const express = require('express');
const router = express.Router();
const db = require('../db/dbConfig');

router.post('/student-login', (req, res) => {
  const { id, password } = req.body;
  db.get("SELECT * FROM students WHERE id = ? AND password = ?", [id, password], (err, row) => {
    if (row) res.json({ name: row.name });
    else res.status(401).send("Invalid credentials");
  });
});

router.post('/student-register', (req, res) => {
  const { name, id, password } = req.body;
  db.run("INSERT INTO students (id, name, password) VALUES (?, ?, ?)", [id, name, password], err => {
    if (err) return res.status(400).send("ID already exists");
    res.send("Registered");
  });
});

router.post('/staff-login', (req, res) => {
  const { password } = req.body;
  if (password === process.env.STAFF_PASSWORD) res.send("Login success");
  else res.status(401).send("Invalid password");
});

module.exports = router;