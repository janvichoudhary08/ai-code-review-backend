# AI-Assisted Code Review – Backend

A static code analysis backend that parses JavaScript source code using AST
and detects code quality issues through a custom rule engine.

---

## 🚀 Features

- AST-based static analysis using Babel
- Modular rule engine architecture
- Detects code quality issues such as:
  - Magic numbers (maintainability issues)
  - Deep conditional nesting (complexity issues)
- Severity-based issue classification
- Line-level issue reporting
- Graceful fallback when AI explanation is unavailable

---

## 🧠 How It Works

1. Parses source code into an AST using Babel
2. Traverses AST nodes
3. Applies multiple analysis rules independently
4. Aggregates and normalizes detected issues
5. Returns structured analysis results via REST API

---

## 🛠 Tech Stack

- Node.js
- Express.js
- Babel Parser & Traverse
- Custom static analysis rule engine




