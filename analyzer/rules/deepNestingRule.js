module.exports = function deepNestingRule(path) {
  const issues = [];

  if (path.node.type !== "IfStatement") {
    return issues;
  }

  let depth = 1;
  let parentPath = path.parentPath;

  // Walk up the AST and count ancestor IfStatements
  while (parentPath) {
    if (parentPath.node.type === "IfStatement") {
      depth++;
    }
    parentPath = parentPath.parentPath;
  }

  // Trigger when nesting exceeds 3
  if (depth > 3) {
    issues.push({
      rule: "DEEP_NESTING",
      severity: "MEDIUM",
      message: `Conditional nesting depth is ${depth}, which exceeds the recommended limit`,
      line: path.node.loc.start.line
    });
  }

  return issues;
};
