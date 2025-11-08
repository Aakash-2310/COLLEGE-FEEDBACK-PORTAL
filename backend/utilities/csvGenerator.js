module.exports = function generateCSV(rows) {
  let csv = "Name,Email,Student ID,Type,Category,Feedback,Rating,Sentiment,Timestamp\n";
  rows.forEach(r => {
    csv += `${r.name},${r.email},${r.studentId},${r.type},${r.category},${r.feedback},${r.rating},${r.sentiment},${r.timestamp}\n`;
  });
  return csv;
};