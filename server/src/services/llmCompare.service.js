import axios from "axios";

export const llmCompare = async (userText, sources) => {
  const prompt = `
You are a neutral fact evaluator.

Return ONLY valid JSON:
{
  "similarity": number (0-100),
  "evidence_status": "corroborated | partially_correlated | not_found | conflicting",
  "reason": "short explanation"
}

User News:
${userText}

Trusted Sources:
${sources.join("\n")}
`;

  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "mistral",
      prompt,
      stream: false
    });

    const raw = response.data.response;

    const json = JSON.parse(
      raw.substring(raw.indexOf("{"), raw.lastIndexOf("}") + 1)
    );

    return {
      similarity: Number(json.similarity) || 0,
      status: json.evidence_status || "not_found",
      reason: json.reason || "No clear evidence found"
    };
  } catch (err) {
    return {
      similarity: 0,
      status: "not_found",
      reason: "Unable to evaluate evidence at this time"
    };
  }
};
