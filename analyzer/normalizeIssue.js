function normalizeIssue(issue) {
    return {
        rule: issue.rule,
        severity: issue.severity,
        message: issue.message,
        location: {
            startLine: issue.startLine || issue.line || null,
            endLine: issue.endLine || null
        },
        explanation: null,
        suggestion: null
    };
}

module.exports = normalizeIssue;
