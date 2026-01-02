const client = require("./openaiClient");
const { buildBatchExplanationPrompt } = require("./prompts");

async function explainIssues(issues, codeSnippet) {
    if (issues.length === 0) return [];

    try {
        const prompt = buildBatchExplanationPrompt(issues, codeSnippet);

        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.2
        });

        return JSON.parse(response.choices[0].message.content);

    } catch (error) {
    return issues.map(issue => ({
        rule: issue.rule,
        explanation: "AI explanation temporarily unavailable.",
        suggestion: "Please retry later."
    }));
}
}

module.exports = explainIssues;
