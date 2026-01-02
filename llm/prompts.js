function buildBatchExplanationPrompt(issues, codeSnippet) {
    return `
You are a senior software engineer.

For each issue below, explain:
1. Why it is a problem
2. How to improve it

Issues:
${issues.map((i, idx) => `
${idx + 1}.
Rule: ${i.rule}
Severity: ${i.severity}
`).join("\n")}

Code:
${codeSnippet}

Respond ONLY in valid JSON array format:
[
  {
    "rule": "RULE_NAME",
    "explanation": "...",
    "suggestion": "..."
  }
]
`;
}

module.exports = { buildBatchExplanationPrompt };
