module.exports = function magicNumberRule(path) {
  const issues = [];

  const value = path.node.value;
  const parent = path.parent;

  // Ignore 0 and 1 (common exceptions)
  if (value === 0 || value === 1) {
    return issues;
  }

  //  Ignore numbers assigned to named constants
  if (
    parent &&
    parent.type === "VariableDeclarator" &&
    parent.id &&
    parent.id.type === "Identifier" &&
    parent.id.name === parent.id.name.toUpperCase()
  ) {
    return issues;
  }

  //  Flag everything else
  issues.push({
    rule: "MAGIC_NUMBER",
    severity: "LOW",
    message: `Magic number detected: ${value}`,
    line: path.node.loc.start.line
  });

  return issues;
};
