module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "build",
        "chore",
        "ci",
        "docs",
        "feat",
        "fix",
        "perf",
        "refactor",
        "revert",
        "style",
        "test",
        "agent",
        "lint",
        "skill",
        "tool"
      ],
    ],

    "scope-enum": [2, "always", ["admin", "api", "client"]],
  },
};
