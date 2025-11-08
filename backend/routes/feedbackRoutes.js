const express = require('express');
const router = express.Router();
const db = require('../db/dbConfig');
const detectSentiment = require('../utilities/sentimentDetector');

router.post('/submit', (req, res) => {
  const { name, email, studentId, type, category, feedback, rating } = req.body;
  const sentiment = detectSentiment(feedback);
  const timestamp = new Date().toISOString();

  db.run(`INSERT INTO feedbacks (name, email, studentId, type, category, feedback, rating, sentiment, timestamp)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, email, studentId, type, category, feedback, rating, sentiment, timestamp],
    err => {
      if (err) return res.status(500).send("DB error");
      res.send("Feedback submitted");
    });
});

router.get('/all', (req, res) => {
  db.all("SELECT * FROM feedbacks", (err, rows) => {
    if (err) return res.status(500).send("DB error");
    res.json(rows);
  });
});

module.exports = router;