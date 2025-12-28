export const rulesEngine = (text) => {
  let score = 100;
  const reasons = [];

  if (/!!+/.test(text)) {
    score -= 20;
    reasons.push("Sensational punctuation detected");
  }

  if (/urgent|share immediately|forwarded/i.test(text)) {
    score -= 25;
    reasons.push("Artificial urgency detected");
  }

  if (!/reuters|bbc|who|gov|official/i.test(text)) {
    score -= 15;
    reasons.push("No trusted source mentioned");
  }

  score = Math.max(0, Math.min(100, score));

  return {
    score,
    reasons
  };
};
