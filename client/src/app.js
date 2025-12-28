const analyzeBtn = document.getElementById("analyzeBtn");
const newsInput = document.getElementById("newsInput");

const resultBox = document.getElementById("resultBox");
const resultTitle = document.getElementById("resultTitle");
const resultDesc = document.getElementById("resultDesc");
const verdict = document.getElementById("verdict");
const risk = document.getElementById("risk");
const score = document.getElementById("score");

analyzeBtn.addEventListener("click", async () => {
  const text = newsInput.value.trim();

  if (!text) {
    alert("Please paste some news text");
    return;
  }

  analyzeBtn.innerText = "Analyzing...";
  analyzeBtn.disabled = true;

  try {
    const res = await fetch("http://localhost:5050/api/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content: text }),
    });

    const data = await res.json();

    resultBox.classList.remove("hidden");
    resultTitle.innerText = data.userMessage.title;
    resultDesc.innerText = data.userMessage.description;
    verdict.innerText = data.verdict;
    risk.innerText = data.riskLevel;
    score.innerText = data.credibility.score ?? "N/A";

  } catch (err) {
    alert("Backend not reachable");
    console.error(err);
  } finally {
    analyzeBtn.innerText = "Analyze Credibility";
    analyzeBtn.disabled = false;
  }
});
