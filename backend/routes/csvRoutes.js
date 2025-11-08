const express = require('express');
const router = express.Router();
const db = require('../db/dbConfig');
const generateCSV = require('../utilities/csvGenerator');

router.get('/download', (req, res) => {
  db.all("SELECT * FROM feedbacks", (err, rows) => {
    if (err) return res.status(500).send("DB error");
    const csv = generateCSV(rows);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=feedbacks.csv');
    res.send(csv);
  });
});

module.exports = router;