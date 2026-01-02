module.exports = function longFunctionRule(path) {
    const issues = [];

    if (!path.node.body || !path.node.body.body) return issues;

    const lineCount =
        path.node.loc.end.line - path.node.loc.start.line;

    if (lineCount > 30) {
        issues.push({
            rule: "LONG_FUNCTION",
            severity: "MEDIUM",
            message: "Function exceeds recommended length",
            startLine: path.node.loc.start.line,
            endLine: path.node.loc.end.line
        });
    }

    return issues;
};
