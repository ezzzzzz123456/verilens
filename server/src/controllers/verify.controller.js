import { extractInput } from "../services/extractInput.service.js";
import { scrapeSources } from "../services/scrapeSources.service.js";
import { llmCompare } from "../services/llmCompare.service.js";
import { rulesEngine } from "../services/rulesEngine.service.js";
import { finalDecision } from "../services/finalDecision.service.js";

export const verifyNews = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ error: "No content provided" });
    }

    const cleanText = await extractInput(content);
    const sources = await scrapeSources();
    const llmResult = await llmCompare(cleanText, sources);
    const rulesResult = rulesEngine(cleanText);
    const decision = finalDecision(llmResult, rulesResult);

    res.json({
      verdict: decision.verdict,
      riskLevel: decision.riskLevel,
      contextMatch: {
        percentage: llmResult.similarity,
        status: llmResult.status,
        reason: llmResult.reason
      },
      credibility: {
        score: rulesResult.score,
        issues: rulesResult.reasons
      },
      userMessage: decision.userMessage
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Verification failed" });
  }
};
