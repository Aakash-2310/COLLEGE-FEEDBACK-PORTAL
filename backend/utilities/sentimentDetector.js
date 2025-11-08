module.exports = function detectSentiment(text) {
  const positives = ["good", "great", "excellent", "clean", "friendly", "helpful", "nice", "amazing", "wonderful", "perfect"];
  const negatives = ["bad", "poor", "dirty", "rude", "worst", "terrible", "awful", "horrible", "disappointing", "unsatisfactory"];
  text = text.toLowerCase();
  if (positives.some(w => text.includes(w))) return "positive";
  if (negatives.some(w => text.includes(w))) return "negative";
  return "neutral";
};