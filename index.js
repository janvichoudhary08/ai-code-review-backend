require("dotenv").config({ path: ".env" });

const express = require("express");
const cors = require("cors");
const analyzeCode = require("./analyzer/analyzeCode");
const explainIssues = require("./llm/explainIssues");

const app = express();

app.use(cors());
app.use(express.json());

/**
 * Health check
 */
app.get("/health", (_, res) => {
    res.json({ status: "ok" });
});

/**
 * Static code analysis endpoint
 */
app.post("/api/analyze", async (req, res) => {
    const { language, code, explain } = req.body;

    if (!language || !code) {
        return res.status(400).json({
            error: "language and code are required"
        });
    }

    if (language !== "js") {
        return res.status(400).json({
            error: "Only JavaScript is supported currently"
        });
    }

    const issues = analyzeCode(code);

    // No AI call needed
    if (!explain || issues.length === 0) {
        return res.json({
            language,
            issueCount: issues.length,
            aiStatus: "not-requested",
            issues
        });
    }

    // Batched LLM explanation (single call)
    const explanations = await explainIssues(issues, code);

    // Detect AI availability (clean & explicit)
    const aiStatus =
        explanations.length > 0 &&
        explanations[0].explanation === "AI explanation temporarily unavailable."
            ? "unavailable"
            : "available";

    explanations.forEach(exp => {
        const issue = issues.find(i => i.rule === exp.rule);
        if (issue) {
            issue.explanation = exp.explanation;
            issue.suggestion = exp.suggestion;
        }
    });

    res.json({
        language,
        issueCount: issues.length,
        aiStatus,
        issues
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Analyzer running on port ${PORT}`);
});
