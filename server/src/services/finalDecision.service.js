export const finalDecision = (llm, rules) => {
  const { similarity, status } = llm;
  const credibility = rules.score;

  // 🔴 High Risk
  if (similarity < 30 && credibility < 40) {
    return {
      verdict: "Likely misinformation",
      riskLevel: "High",
      userMessage: {
        title: "⚠️ High Misinformation Risk Detected",
        description:
          "Low alignment with trusted sources and multiple credibility issues were detected. Please verify before sharing."
      }
    };
  }

  // 🟢 Low Risk
  if (similarity >= 60 && credibility >= 70 && status === "corroborated") {
    return {
      verdict: "Likely reliable information",
      riskLevel: "Low",
      userMessage: {
        title: "✅ Information Appears Reliable",
        description:
          "This information aligns well with trusted sources and shows strong credibility indicators."
      }
    };
  }

  // 🟡 Medium / Uncertain
  return {
    verdict: "Partially verified or inconclusive",
    riskLevel: "Medium",
    userMessage: {
      title: "⚠️ Information Requires Caution",
      description:
        "Some signals align with public sources, but full confirmation is unavailable at this time."
    }
  };
};
