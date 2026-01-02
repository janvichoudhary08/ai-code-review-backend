const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const normalizeIssue = require("./normalizeIssue");

const longFunctionRule = require("./rules/longFunctionRule");
const deepNestingRule = require("./rules/deepNestingRule");
const magicNumberRule = require("./rules/magicNumberRule");

function analyzeCode(code) {
    const ast = parser.parse(code, {
        sourceType: "module",
        plugins: ["jsx"]
    });

    const issues = [];

    traverse(ast, {
    FunctionDeclaration(path) {
        issues.push(...longFunctionRule(path));
    },
    ArrowFunctionExpression(path) {
        issues.push(...longFunctionRule(path));
    },
    IfStatement(path) {
        issues.push(...deepNestingRule(path));
    },
    NumericLiteral(path) {
        issues.push(...magicNumberRule(path));
    }
});


return issues.map(normalizeIssue);
}

module.exports = analyzeCode;
